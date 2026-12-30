"use client";

import { useEffect, useRef, useState } from "react";
import type * as THREE from "three";
import { loadGsap } from "@/lib/gsap";
import { sceneScrub } from "@/lib/scene";
import { scrollToHash } from "@/lib/lenis";
import styles from "./TunnelIntro.module.css";

const TUNNEL_WIDTH = 2;
const TUNNEL_HEIGHT = 1.8;
const SEGMENT_DEPTH = 1;
const LINE_RADIUS = 0.003;
const SCROLL_TO_Z = 0.05;
const CAMERA_CHASE = 0.1;
const FADE_IN = 1;

const BACKGROUND = "#0a0a0c";
const LINE_COLOR = "#9a9aa0";
const COLORS = ["#F97316", "#FFB347", "#C2410C", "#FB923C", "#F59E0B", "#EA580C"];
const TILE_TITLES = ["React.js", "FastAPI", "RAG · AI", "Node.js", "NLP"];

const STAGES = 6;
const TRAVEL_UNITS = 920;
const TRAVEL_CURVE = 1.3;
const IDLE_DRIFT = 5;
const T_START = 0.68;
const T_RELEASE = 0.84;
const MOUSE_X = 0.11;
const MOUSE_Y = 0.07;

export default function TunnelIntro({ text = "SUJITH" }: { text?: string }) {
  const rootRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const rootEl = rootRef.current;
    const frame = frameRef.current;
    const canvas = canvasRef.current;
    if (!rootEl || !frame) return;

    let alive = true;
    let disposeAll: (() => void) | null = null;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const compactMobile = window.matchMedia("(max-width: 767px)").matches;
    const compact = window.matchMedia(
      "(max-width: 1000px), (hover: none) and (pointer: coarse)"
    ).matches;

    const fallbackEl = rootEl.querySelector<HTMLElement>(`.${styles.fallback}`);
    const progressWrap = rootEl.querySelector<HTMLElement>(`.${styles.progress}`);
    const hintEl = rootEl.querySelector<HTMLElement>(`.${styles.hint}`);
    const stageEl = rootEl.querySelector<HTMLElement>(`.${styles.stageNow}`);
    const fillEl = rootEl.querySelector<HTMLElement>(`.${styles.progFill}`);

    const attachFallbackFade = (
      gsap: Awaited<ReturnType<typeof loadGsap>>["gsap"],
      ScrollTrigger: Awaited<ReturnType<typeof loadGsap>>["ScrollTrigger"]
    ) => {
      const st = ScrollTrigger.create({
        ...sceneScrub(rootEl),
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          const fade = gsap.utils.clamp(0, 1, (p - 0.72) / 0.25);
          frame.style.opacity = String(1 - fade);
          frame.style.pointerEvents = fade >= 0.95 ? "none" : "auto";
          frame.style.visibility = fade >= 0.99 ? "hidden" : "visible";
          if (fallbackEl) fallbackEl.style.transform = `scale(${1 + p * 0.14})`;
          if (fillEl) fillEl.style.transform = `scaleX(${p.toFixed(4)})`;
          const stage = Math.min(STAGES, 1 + Math.floor(p * STAGES));
          if (stageEl) stageEl.textContent = `0${stage}`;
        },
        onLeave: () => {
          frame.style.opacity = "0";
          frame.style.pointerEvents = "none";
          frame.style.visibility = "hidden";
        },
        onEnterBack: () => {
          frame.style.visibility = "visible";
          frame.style.pointerEvents = "auto";
        },
      });
      return () => st.kill();
    };

    // Use lightweight typographic intro on narrow mobile devices and reduced motion
    if (compactMobile || reduced || !canvas) {
      return () => {
        alive = false;
      };
    }

    const startThree = async () => {
      let gsapMod: Awaited<ReturnType<typeof loadGsap>> | null = null;
      try {
        const [THREE, { mergeGeometries }, loadedGsap] = await Promise.all([
          import("three"),
          import("three/examples/jsm/utils/BufferGeometryUtils.js"),
          loadGsap(),
        ]);
        gsapMod = loadedGsap;
        const { gsap, ScrollTrigger } = loadedGsap;
        if (!alive) return;

        const GRID = compact ? 3 : 4;
        const NUM_SEGMENTS = compact ? 8 : 13;
        const FOG_FAR = NUM_SEGMENTS * SEGMENT_DEPTH * 0.95;
        const DPR_CAP = compact ? 1 : 1.5;

        let renderer: THREE.WebGLRenderer;
        try {
          renderer = new THREE.WebGLRenderer({
            canvas,
            antialias: !compact,
            alpha: false,
            powerPreference: "high-performance",
          });
        } catch {
          disposeAll = attachFallbackFade(gsap, ScrollTrigger);
          return;
        }

        renderer.setPixelRatio(Math.min(DPR_CAP, window.devicePixelRatio || 1));

        const bgColor = new THREE.Color(BACKGROUND);
        const getExitColor = () =>
          document.documentElement.getAttribute("data-theme") === "dark"
            ? new THREE.Color("#090909")
            : new THREE.Color("#FFFAF5");
        let exitColor = getExitColor();

        const themeObserver = new MutationObserver(() => {
          exitColor = getExitColor();
        });
        themeObserver.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["data-theme"],
        });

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

        const colorMats = COLORS.map(
          (hex) =>
            new THREE.MeshBasicMaterial({ color: new THREE.Color(hex), side: THREE.DoubleSide })
        );

        // Local procedural gradient/motif textures (zero external network fetches)
        const makeLocalTileTex = (hex: string, label: string) => {
          const c = document.createElement("canvas");
          c.width = 128;
          c.height = 128;
          const g = c.getContext("2d");
          if (g) {
            const grad = g.createLinearGradient(0, 0, 128, 128);
            grad.addColorStop(0, hex);
            grad.addColorStop(1, "#141418");
            g.fillStyle = grad;
            g.fillRect(0, 0, 128, 128);
            g.strokeStyle = "rgba(255,255,255,0.18)";
            g.strokeRect(8, 8, 112, 112);
            g.fillStyle = "rgba(255,255,255,0.85)";
            g.font = "700 18px sans-serif";
            g.textAlign = "center";
            g.textBaseline = "middle";
            g.fillText(label, 64, 64);
          }
          const tex = new THREE.CanvasTexture(c);
          tex.minFilter = THREE.LinearFilter;
          tex.generateMipmaps = false;
          tex.colorSpace = THREE.SRGBColorSpace;
          return tex;
        };

        const imageMats = TILE_TITLES.map((label, idx) => {
          const tex = makeLocalTileTex(COLORS[idx % COLORS.length], label);
          return new THREE.MeshBasicMaterial({
            map: tex,
            transparent: true,
            opacity: 0,
            side: THREE.DoubleSide,
          });
        });

        const fading: THREE.MeshBasicMaterial[] = [];
        const fadeTimer = window.setTimeout(() => {
          if (alive) fading.push(...imageMats);
        }, 250);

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

        const tubeParts: THREE.BufferGeometry[] = [];
        const addTubePart = (
          geo: THREE.BufferGeometry,
          x: number,
          y: number,
          z = 0
        ) => {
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

        const SLOTS: {
          geo: THREE.BufferGeometry;
          pos: THREE.Vector3;
          rot: THREE.Euler;
        }[] = [];
        {
          const z = -SEGMENT_DEPTH / 2;
          for (let i = 0; i < GRID; i++) {
            const x = -hw + i * colW + colW / 2;
            SLOTS.push({
              geo: geoFloor,
              pos: new THREE.Vector3(x, -hh, z),
              rot: new THREE.Euler(-Math.PI / 2, 0, 0),
            });
            SLOTS.push({
              geo: geoFloor,
              pos: new THREE.Vector3(x, hh, z),
              rot: new THREE.Euler(Math.PI / 2, 0, 0),
            });
          }
          for (let i = 0; i < GRID; i++) {
            const y = -hh + i * rowH + rowH / 2;
            SLOTS.push({
              geo: geoWall,
              pos: new THREE.Vector3(-hw, y, z),
              rot: new THREE.Euler(0, Math.PI / 2, 0),
            });
            SLOTS.push({
              geo: geoWall,
              pos: new THREE.Vector3(hw, y, z),
              rot: new THREE.Euler(0, -Math.PI / 2, 0),
            });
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

          const slabs = SLOTS.map((slot) => {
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

        let maskW = 0;
        let maskH = 0;

        const buildMask = (force = false) => {
          const w = Math.max(1, frame.clientWidth);
          const h = Math.max(1, frame.clientHeight);
          if (!force && Math.abs(w - maskW) < 2 && Math.abs(h - maskH) < 2) return;
          maskW = w;
          maskH = h;
          const m = document.createElement("canvas");
          m.width = Math.floor(w);
          m.height = Math.floor(h);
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
        };
        const ro = new ResizeObserver(resize);
        ro.observe(frame);
        resize();
        document.fonts?.ready?.then(() => {
          if (alive) buildMask(true);
        });

        let progress = 0;
        let scrollPos = 0;
        let idle = 0;
        let mx = 0;
        let my = 0;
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

        let running = false;
        let idleAccum = 0;
        const idleStepMs = compact ? 66 : 42;

        const tick = (_t: number, deltaMs: number) => {
          if (!alive || !running) return;

          const activeMotion =
            progress > 0.0005 || Math.abs(mx) > 0.01 || Math.abs(my) > 0.01 || fading.length > 0;
          let dt = Math.min(deltaMs / 1000, 1 / 30);
          if (!activeMotion) {
            idleAccum += deltaMs;
            if (idleAccum < idleStepMs) return;
            dt = Math.min(idleAccum / 1000, 0.1);
            idleAccum = 0;
          } else {
            idleAccum = 0;
          }

          idle += IDLE_DRIFT * dt;
          const target = Math.pow(progress, TRAVEL_CURVE) * TRAVEL_UNITS + idle;
          scrollPos += (target - scrollPos) * 0.07;

          const want = -SCROLL_TO_Z * scrollPos;
          camera.position.z += CAMERA_CHASE * (want - camera.position.z);
          camera.position.x += (mx * MOUSE_X - camera.position.x) * 0.06;
          camera.position.y += (-my * MOUSE_Y - camera.position.y) * 0.06;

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

          const k = gsap.utils.clamp(0, 1, (progress - T_START) / (1 - T_START));
          if (k > 0) {
            const eased = k * k * (3 - 2 * k);
            (scene.background as THREE.Color).copy(bgColor).lerp(exitColor, eased);
            fog.color.copy(bgColor).lerp(exitColor, eased);
            fog.far = FOG_FAR - (FOG_FAR - 2.2) * eased;
            lineMaterial.opacity = 0.5 * (1 - eased);
          } else {
            (scene.background as THREE.Color).copy(bgColor);
            fog.color.copy(bgColor);
            fog.far = FOG_FAR;
            lineMaterial.opacity = 0.5;
          }

          const rel = gsap.utils.clamp(0, 1, (progress - T_RELEASE) / (1 - T_RELEASE));
          canvas.style.opacity = String(1 - rel);
          if (progressWrap) progressWrap.style.opacity = String(1 - rel);
          if (hintEl) hintEl.style.opacity = String(Math.max(0, 1 - progress * 6) * (1 - rel));
          frame.style.pointerEvents = rel >= 0.85 ? "none" : "auto";
          frame.style.visibility = rel >= 0.99 ? "hidden" : "visible";

          renderer.render(scene, camera);
        };

        let firstFrameRendered = false;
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
        renderer.render(scene, camera);
        firstFrameRendered = true;
        if (firstFrameRendered && alive) setCanvasReady(true);
        startLoop();

        const st = ScrollTrigger.create({
          ...sceneScrub(rootEl),
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            progress = self.progress;
            const stage = Math.min(STAGES, 1 + Math.floor(self.progress * STAGES));
            if (stage !== stageShown && stageEl) {
              stageShown = stage;
              stageEl.textContent = `0${stage}`;
            }
            if (fillEl) fillEl.style.transform = `scaleX(${self.progress.toFixed(4)})`;
          },
          onLeave: () => {
            stopLoop();
            frame.style.pointerEvents = "none";
            frame.style.visibility = "hidden";
          },
          onEnterBack: () => {
            frame.style.visibility = "visible";
            frame.style.pointerEvents = "auto";
            startLoop();
          },
        });

        disposeAll = () => {
          stopLoop();
          st.kill();
          ro.disconnect();
          themeObserver.disconnect();
          window.clearTimeout(fadeTimer);
          frame.removeEventListener("pointermove", onPointerMove);
          frame.removeEventListener("pointerleave", onPointerLeave);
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
          renderer.forceContextLoss?.();
          renderer.dispose();
        };
      } catch {
        if (gsapMod) {
          disposeAll = attachFallbackFade(gsapMod.gsap, gsapMod.ScrollTrigger);
        }
      }
    };

    const ric = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let started = false;
    const kick = () => {
      if (started || !alive) return;
      started = true;
      window.removeEventListener("wheel", kick);
      window.removeEventListener("pointermove", kick);
      window.removeEventListener("keydown", kick);
      void startThree();
    };
    window.addEventListener("wheel", kick, { once: true, passive: true });
    window.addEventListener("pointermove", kick, { once: true, passive: true });
    window.addEventListener("keydown", kick, { once: true, passive: true });

    const idleId = ric.requestIdleCallback
      ? ric.requestIdleCallback(kick, { timeout: 1200 })
      : window.setTimeout(kick, 450);

    return () => {
      alive = false;
      window.removeEventListener("wheel", kick);
      window.removeEventListener("pointermove", kick);
      window.removeEventListener("keydown", kick);
      if (ric.cancelIdleCallback) ric.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
      disposeAll?.();
    };
  }, [text]);

  return (
    <section className={styles.intro} id="intro" ref={rootRef}>
      <div className={styles.frame} ref={frameRef}>
        <div
          className={`${styles.fallbackWrap} ${canvasReady ? styles.fallbackHidden : ""}`}
          aria-hidden="true"
        >
          <span className={styles.fallback}>{text}</span>
          <p className={styles.fallbackSub}>Full Stack Developer · Portfolio V2</p>
        </div>
        <canvas
          ref={canvasRef}
          className={`${styles.canvas} ${canvasReady ? styles.canvasVisible : ""}`}
          aria-hidden="true"
        />
        <p className={styles.srOnly}>{text} — Full Stack Developer Opening</p>

        <p className={styles.hint} aria-hidden="true">
          Scroll to enter
        </p>

        <button
          type="button"
          className={styles.skipBtn}
          onClick={() => scrollToHash("#home")}
          aria-label="Skip intro"
          title="Skip opening tunnel to portfolio"
        >
          Skip intro ↓
        </button>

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
