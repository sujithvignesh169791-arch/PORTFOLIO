"use client";

/*
 * SECTION 01 — THE OPENING. The live Three.js Gallery Tunnel seen through
 * "SUJITH", stretched into a ~5.5-viewport cinematic journey that hands
 * over to the real Hero.
 *
 * Journey design:
 *   · The section pins; pin progress maps to tunnel travel through an
 *     ease-in curve (p^1.35) — the deeper you go, the faster panels pass.
 *   · Motion is double-smoothed for physicality: scrub smoothing feeds a
 *     travel-lerp, which feeds the reference's camera-chase lerp. Slow
 *     scrolling drifts; hard flicks accelerate; nothing ever snaps.
 *   · A slow idle drift keeps the world alive before the first scroll.
 *   · THE TRANSITION (final ~22%): background and fog lerp to white while
 *     the fog wall closes in — the world compresses into brightness, the
 *     typography dissolves into the page (inside becomes white like the
 *     outside), the canvas releases, the nav arrives, and the Hero rises.
 *   · Nav is hidden while the journey runs (body class, see Nav.module.css).
 *   · Mobile: reduced grid, fewer segments, tighter DPR cap.
 *   · Reduced motion: a single static masked frame, no pin.
 */

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { sceneScrub } from "@/lib/scene";
import styles from "./TunnelIntro.module.css";
import { useLang } from "@/lib/i18n";

/* ---------- tunnel constants (from the supplied implementation) ---------- */
const TUNNEL_WIDTH = 2;
const TUNNEL_HEIGHT = 1.8;
const SEGMENT_DEPTH = 1;
const LINE_RADIUS = 0.003;
const SCROLL_TO_Z = 0.05;
const CAMERA_CHASE = 0.1;
const FADE_IN = 1;

const BACKGROUND = "#0a0a0c";
const LINE_COLOR = "#9a9aa0";
const COLORS = ["#FF6A00", "#AB54F7", "#FF2E0F", "#0072E3", "#00AA3C", "#FFB200"];

const IMAGES = [
  "https://imagedelivery.net/IEUjvl3YUlxY-MrTpOAWDQ/f8b3688c-11d0-425c-0b6f-66f133322c00/w=400",
  "https://imagedelivery.net/IEUjvl3YUlxY-MrTpOAWDQ/c083d83a-f5a4-4434-989f-4eaa9bbe7500/w=400",
  "https://imagedelivery.net/IEUjvl3YUlxY-MrTpOAWDQ/12e8b0be-f114-4134-1ab7-53116bfc2800/w=400",
  "https://imagedelivery.net/IEUjvl3YUlxY-MrTpOAWDQ/b14ae2a2-1116-4a7f-0a18-1d74c4a46f00/w=400",
  "https://imagedelivery.net/IEUjvl3YUlxY-MrTpOAWDQ/babdb603-8b5b-4520-58d6-240a34463c00/w=400",
];

/* ---------- journey design ---------- */
const STAGES = 6; /* progress rail: 01 … 06 */
const TRAVEL_UNITS = 1050; /* total tunnel travel across the journey */
const TRAVEL_CURVE = 1.35; /* ease-in: the journey accelerates toward its climax */
const IDLE_DRIFT = 5; /* travel units/s while resting — the world never freezes */
const T_START = 0.78; /* transition begins (brighten) */
const T_RELEASE = 0.9; /* canvas begins to release (fade) */
const MOUSE_X = 0.11;
const MOUSE_Y = 0.07;

export default function TunnelIntro({ text = "SUJITH" }: { text?: string }) {
  const rootRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglOk, setWebglOk] = useState(true);
  const { t } = useLang();

  useEffect(() => {
    const rootEl = rootRef.current;
    const frame = frameRef.current;
    const canvas = canvasRef.current;
    if (!rootEl || !frame || !canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    /* same boundary as the rest of the site — a landscape phone must not get
       the desktop tunnel density */
    const compact = window.matchMedia(
      "(max-width: 1000px), (hover: none) and (pointer: coarse)"
    ).matches;

    /* mobile density reduction */
    const GRID = compact ? 3 : 4;
    const NUM_SEGMENTS = compact ? 8 : 13;
    const FOG_FAR = NUM_SEGMENTS * SEGMENT_DEPTH * 0.95;
    const DPR_CAP = compact ? 1 : 1.5;

    /* ================= renderer / scene ================= */
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: !compact,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      requestAnimationFrame(() => setWebglOk(false));
      return;
    }
    renderer.setPixelRatio(Math.min(DPR_CAP, window.devicePixelRatio || 1));

    const bgColor = new THREE.Color(BACKGROUND);
    const white = new THREE.Color("#ffffff");

    const scene = new THREE.Scene();
    scene.background = bgColor.clone();
    const fog = new THREE.Fog(bgColor.clone(), 0.01, FOG_FAR);
    scene.fog = fog;

    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
    camera.position.set(0, 0, 0);

    const lineMaterial = new THREE.MeshBasicMaterial({
      color: new THREE.Color(LINE_COLOR),
      transparent: true,
      opacity: 0.5,
    });

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    const fading: THREE.MeshBasicMaterial[] = [];
    let alive = true;

    const colorMats = COLORS.map(
      (hex) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex), side: THREE.DoubleSide })
    );
    const makeFallbackTex = (hex: string) => {
      const c = document.createElement("canvas");
      c.width = 64;
      c.height = 64;
      const g = c.getContext("2d");
      if (g) {
        const grad = g.createLinearGradient(0, 0, 64, 64);
        grad.addColorStop(0, hex);
        grad.addColorStop(1, "#141418");
        g.fillStyle = grad;
        g.fillRect(0, 0, 64, 64);
      }
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    const imageMats = IMAGES.map(
      () => new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, side: THREE.DoubleSide })
    );

    const loadTimer = window.setTimeout(() => {
      if (!alive) return;
      imageMats.forEach((mat, idx) => {
        loader.load(
          IMAGES[idx],
          (tex) => {
            if (!alive) {
              tex.dispose();
              return;
            }
            tex.minFilter = THREE.LinearFilter;
            tex.generateMipmaps = false;
            tex.colorSpace = THREE.SRGBColorSpace;
            mat.map = tex;
            mat.needsUpdate = true;
            fading.push(mat);
          },
          undefined,
          () => {
            if (!alive) return;
            mat.map = makeFallbackTex(COLORS[idx % COLORS.length]);
            mat.needsUpdate = true;
            fading.push(mat);
          }
        );
      });
    }, 450);

    /* ================= geometry ================= */
    const hw = TUNNEL_WIDTH / 2;
    const hh = TUNNEL_HEIGHT / 2;
    const colW = TUNNEL_WIDTH / GRID;
    const rowH = TUNNEL_HEIGHT / GRID;

    const geoFloor = new THREE.PlaneGeometry(colW, SEGMENT_DEPTH);
    const geoWall = new THREE.PlaneGeometry(SEGMENT_DEPTH, rowH);
    const geoTubeZ = new THREE.TubeGeometry(
      new THREE.LineCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -SEGMENT_DEPTH)),
      1,
      LINE_RADIUS,
      4
    );
    const geoTubeX = new THREE.TubeGeometry(
      new THREE.LineCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(TUNNEL_WIDTH, 0, 0)),
      1,
      LINE_RADIUS,
      4
    );
    const geoTubeY = new THREE.TubeGeometry(
      new THREE.LineCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, TUNNEL_HEIGHT, 0)),
      1,
      LINE_RADIUS,
      4
    );

    /* Merge all grid tubes of a segment into a single BufferGeometry (1 draw call vs 24). */
    const tubeParts: THREE.BufferGeometry[] = [];
    const addTubePart = (geo: THREE.BufferGeometry, x: number, y: number, z = 0) => {
      const g = geo.clone();
      g.translate(x, y, z);
      tubeParts.push(g);
    };
    for (let i = 0; i <= GRID; i++) {
      const x = -hw + i * colW;
      addTubePart(geoTubeZ, x, -hh);
      addTubePart(geoTubeZ, x, hh);
    }
    for (let i = 1; i < GRID; i++) {
      const y = -hh + i * rowH;
      addTubePart(geoTubeZ, -hw, y);
      addTubePart(geoTubeZ, hw, y);
    }
    addTubePart(geoTubeX, -hw, -hh);
    addTubePart(geoTubeX, -hw, hh);
    addTubePart(geoTubeY, -hw, -hh);
    addTubePart(geoTubeY, hw, -hh);
    const mergedGridGeo = mergeGeometries(tubeParts, false);
    tubeParts.forEach((g) => g.dispose());

    const SLOTS: { geo: THREE.BufferGeometry; pos: THREE.Vector3; rot: THREE.Euler }[] = [];
    {
      const z = -SEGMENT_DEPTH / 2;
      for (let i = 0; i < GRID; i++) {
        const x = -hw + i * colW + colW / 2;
        SLOTS.push({ geo: geoFloor, pos: new THREE.Vector3(x, -hh, z), rot: new THREE.Euler(-Math.PI / 2, 0, 0) });
        SLOTS.push({ geo: geoFloor, pos: new THREE.Vector3(x, hh, z), rot: new THREE.Euler(Math.PI / 2, 0, 0) });
      }
      for (let i = 0; i < GRID; i++) {
        const y = -hh + i * rowH + rowH / 2;
        SLOTS.push({ geo: geoWall, pos: new THREE.Vector3(-hw, y, z), rot: new THREE.Euler(0, Math.PI / 2, 0) });
        SLOTS.push({ geo: geoWall, pos: new THREE.Vector3(hw, y, z), rot: new THREE.Euler(0, -Math.PI / 2, 0) });
      }
    }

    let imageIndex = 0;
    let colorIndex = 0;
    let populateIndex = 0;

    function populate(group: THREE.Group) {
      const takesSlabs = populateIndex % 2 === 0;
      populateIndex++;
      const slabs = group.userData.slabs as THREE.Mesh[];
      for (const slab of slabs) {
        if (!takesSlabs || Math.random() > 0.5) {
          slab.visible = false;
          continue;
        }
        slab.visible = true;
        if (Math.random() > 0.5) {
          slab.material = colorMats[(5 * colorIndex) % colorMats.length];
          colorIndex++;
        } else {
          slab.material = imageMats[(3 * imageIndex) % imageMats.length];
          imageIndex++;
        }
      }
    }

    function createSegment(z: number) {
      const group = new THREE.Group();
      group.position.z = z;
      group.add(new THREE.Mesh(mergedGridGeo, lineMaterial));

      const slabs: THREE.Mesh[] = SLOTS.map((slot) => {
        const m = new THREE.Mesh(slot.geo, colorMats[0]);
        m.position.copy(slot.pos);
        m.rotation.copy(slot.rot);
        m.visible = false;
        group.add(m);
        return m;
      });
      group.userData.slabs = slabs;
      populate(group);
      return group;
    }

    const segments: THREE.Group[] = [];
    for (let i = 0; i < NUM_SEGMENTS; i++) {
      const g = createSegment(-i * SEGMENT_DEPTH);
      scene.add(g);
      segments.push(g);
    }

    /* ================= typography mask ================= */
    let maskW = 0;
    let maskH = 0;

    const buildMask = (force = false) => {
      const w = Math.max(1, frame.clientWidth);
      const h = Math.max(1, frame.clientHeight);
      if (!force && Math.abs(w - maskW) < 2 && Math.abs(h - maskH) < 2) return;
      maskW = w;
      maskH = h;
      const dpr = 1;
      const m = document.createElement("canvas");
      m.width = Math.floor(w * dpr);
      m.height = Math.floor(h * dpr);
      const ctx = m.getContext("2d");
      if (!ctx) return;
      const family = getComputedStyle(document.body).fontFamily || "Inter, sans-serif";
      let size = h * 0.62;
      ctx.font = `900 ${size}px ${family}`;
      if ("letterSpacing" in ctx) {
        (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "-0.04em";
      }
      const measured = ctx.measureText(text).width;
      size = Math.min(size, (size * (w * 0.94)) / Math.max(1, measured));
      ctx.font = `900 ${size}px ${family}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#000";
      ctx.fillText(text, w / 2, h / 2 + size * 0.02);
      const url = m.toDataURL("image/png");
      canvas.style.maskImage = `url(${url})`;
      canvas.style.maskSize = "100% 100%";
      canvas.style.maskRepeat = "no-repeat";
      canvas.style.setProperty("-webkit-mask-image", `url(${url})`);
      canvas.style.setProperty("-webkit-mask-size", "100% 100%");
      canvas.style.setProperty("-webkit-mask-repeat", "no-repeat");
    };

    const resize = () => {
      const w = Math.max(1, frame.clientWidth);
      const h = Math.max(1, frame.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      buildMask();
      if (reduced) renderer.render(scene, camera);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(frame);
    resize();
    document.fonts?.ready?.then(() => {
      if (alive) buildMask(true);
    });

    const disposeScene = () => {
      window.clearTimeout(loadTimer);
      mergedGridGeo.dispose();
      geoFloor.dispose();
      geoWall.dispose();
      geoTubeZ.dispose();
      geoTubeX.dispose();
      geoTubeY.dispose();
      for (const m of colorMats) m.dispose();
      for (const m of imageMats) {
        m.map?.dispose();
        m.dispose();
      }
      lineMaterial.dispose();
      renderer.dispose();
    };

    /* ================= reduced motion: one static frame, no pin ================= */
    if (reduced) {
      renderer.render(scene, camera);
      return () => {
        alive = false;
        ro.disconnect();
        disposeScene();
      };
    }

    /* ================= journey state ================= */
    let progress = 0; /* pin progress, scrub-smoothed by ScrollTrigger */
    let scrollPos = 0; /* travel, lerped toward target — the inertia layer */
    let idle = 0;
    let mx = 0;
    let my = 0;

    const stageEl = rootEl.querySelector<HTMLElement>(`.${styles.stageNow}`);
    const fillEl = rootEl.querySelector<HTMLElement>(`.${styles.progFill}`);
    const progressWrap = rootEl.querySelector<HTMLElement>(`.${styles.progress}`);
    const hintEl = rootEl.querySelector<HTMLElement>(`.${styles.hint}`);
    let stageShown = 1;

    const onPointerMove = (e: PointerEvent) => {
      const r = frame.getBoundingClientRect();
      mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      my = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const onPointerLeave = () => {
      mx = 0;
      my = 0;
    };
    frame.addEventListener("pointermove", onPointerMove);
    frame.addEventListener("pointerleave", onPointerLeave);

    /* ================= render loop (synced with gsap.ticker) ================= */
    let running = false;
    let idleAccum = 0;
    const idleStepMs = compact ? 66 : 42;

    const tick = (_t: number, deltaMs: number) => {
      if (!alive || !running) return;

      /* Gentle idle drift before first scroll/pointer interaction to keep
         initial boot main-thread load low; ramps straight to 60fps on interaction. */
      const activeMotion = progress > 0.0005 || Math.abs(mx) > 0.01 || Math.abs(my) > 0.01 || fading.length > 0;
      let dt = Math.min(deltaMs / 1000, 1 / 30);
      if (!activeMotion) {
        idleAccum += deltaMs;
        if (idleAccum < idleStepMs) return;
        dt = Math.min(idleAccum / 1000, 0.1);
        idleAccum = 0;
      } else {
        idleAccum = 0;
      }

      /* travel: eased journey mapping + idle drift, then the inertia lerp */
      idle += IDLE_DRIFT * dt;
      const target = Math.pow(progress, TRAVEL_CURVE) * TRAVEL_UNITS + idle;
      scrollPos += (target - scrollPos) * 0.07;

      const want = -SCROLL_TO_Z * scrollPos;
      camera.position.z += CAMERA_CHASE * (want - camera.position.z);
      camera.position.x += (mx * MOUSE_X - camera.position.x) * 0.06;
      camera.position.y += (-my * MOUSE_Y - camera.position.y) * 0.06;

      /* infinite segment recycling */
      const span = NUM_SEGMENTS * SEGMENT_DEPTH;
      const z = camera.position.z;
      for (const seg of segments) {
        if (seg.position.z > z + SEGMENT_DEPTH) {
          let min = 0;
          for (const s of segments) min = Math.min(min, s.position.z);
          seg.position.z = min - SEGMENT_DEPTH;
          populate(seg);
        } else if (seg.position.z < z - span - SEGMENT_DEPTH) {
          let max = -999999;
          for (const s of segments) max = Math.max(max, s.position.z);
          seg.position.z = max + SEGMENT_DEPTH;
          populate(seg);
        }
      }

      for (let i = fading.length - 1; i >= 0; i--) {
        const m = fading[i];
        m.opacity = Math.min(1, m.opacity + dt / FADE_IN);
        if (m.opacity >= 1) fading.splice(i, 1);
      }

      /* ---- THE TRANSITION: world compresses into white ---- */
      const k = gsap.utils.clamp(0, 1, (progress - T_START) / (1 - T_START));
      if (k > 0) {
        const eased = k * k * (3 - 2 * k);
        (scene.background as THREE.Color).copy(bgColor).lerp(white, eased);
        fog.color.copy(bgColor).lerp(white, eased);
        fog.far = FOG_FAR - (FOG_FAR - 2.2) * eased; /* depth reduces */
        lineMaterial.opacity = 0.5 * (1 - eased);
      } else {
        (scene.background as THREE.Color).copy(bgColor);
        fog.color.copy(bgColor);
        fog.far = FOG_FAR;
        lineMaterial.opacity = 0.5;
      }
      /* canvas releases at the very end — white page remains */
      const rel = gsap.utils.clamp(0, 1, (progress - T_RELEASE) / (1 - T_RELEASE));
      canvas.style.opacity = String(1 - rel);
      if (progressWrap) progressWrap.style.opacity = String(1 - rel);
      if (hintEl) hintEl.style.opacity = String(Math.max(0, 1 - progress * 6) * (1 - rel));

      renderer.render(scene, camera);
    };

    const startLoop = () => {
      if (running) return;
      running = true;
      gsap.ticker.add(tick);
    };
    const stopLoop = () => {
      if (!running) return;
      running = false;
      gsap.ticker.remove(tick);
    };
    startLoop();

    /* ================= the journey, held by its Scene =================
       The Scene's sticky hold pins this section, so no `pin` here — this
       trigger only reads progress across the scene's runway. */
    const st = ScrollTrigger.create({
      ...sceneScrub(rootEl),
      scrub: 0.6,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        progress = self.progress;
        /* progress rail */
        const stage = Math.min(STAGES, 1 + Math.floor(self.progress * STAGES));
        if (stage !== stageShown && stageEl) {
          stageShown = stage;
          stageEl.textContent = `0${stage}`;
        }
        if (fillEl) fillEl.style.transform = `scaleX(${self.progress.toFixed(4)})`;
      },
      onLeave: () => {
        stopLoop();
      },
      onEnterBack: () => {
        startLoop();
      },
    });

    return () => {
      alive = false;
      stopLoop();
      st.kill();
      ro.disconnect();
      frame.removeEventListener("pointermove", onPointerMove);
      frame.removeEventListener("pointerleave", onPointerLeave);
      disposeScene();
    };
  }, [text]);

  return (
    <section className={styles.intro} id="intro" ref={rootRef}>
      <div className={styles.frame} ref={frameRef}>
        {webglOk ? (
          <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
        ) : (
          <span className={styles.fallback}>{text}</span>
        )}
        <h1 className={styles.srOnly}>{text} — Full Stack Developer</h1>

        <p className={styles.hint} aria-hidden="true">
          {t("intro.scroll")}
        </p>

        {/* 01 ━━━━━━ 06 — you're entering the experience */}
        <div className={styles.progress} aria-hidden="true">
          <span className={styles.stageNow}>01</span>
          <span className={styles.progLine}>
            <span className={styles.progFill} />
          </span>
          <span>0{STAGES}</span>
        </div>
      </div>
    </section>
  );
}
