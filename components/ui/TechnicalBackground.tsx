"use client";

import { useEffect, useRef } from "react";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";

/*
 * TechnicalBackground — GPU-composited animated orange gradient mesh +
 * dotted technical grid + subtle fine-pointer spotlight + scroll parallax.
 * Uses zero WebGL contexts and pauses cleanly on reduced-motion / low-core devices.
 */
export default function TechnicalBackground() {
  const rootRef = useRef<HTMLDivElement>(null);
  const meshRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const mesh = meshRef.current;
    const spot = spotRef.current;
    if (!root || !mesh || prefersReducedMotion()) return;

    const lowPower =
      (typeof navigator !== "undefined" &&
        typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency <= 2) ||
      window.matchMedia("(max-width: 768px)").matches;

    if (lowPower) return;

    let alive = true;
    let revertCtx: (() => void) | null = null;
    void loadGsap().then(({ gsap }) => {
      if (!alive) return;
      const ctx = gsap.context(() => {
        gsap.to(mesh, {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
          },
        });
      }, root);
      revertCtx = () => ctx.revert();
    });

    const finePointer = !lowPower && window.matchMedia("(pointer: fine)").matches;
    let rafId = 0;
    let targetX = 50;
    let targetY = 30;
    let active = false;

    const onMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth) * 100;
      targetY = (e.clientY / window.innerHeight) * 100;
      if (!active) {
        active = true;
        rafId = requestAnimationFrame(() => {
          active = false;
          if (spot) {
            spot.style.background = `radial-gradient(520px circle at ${targetX.toFixed(
              1
            )}% ${targetY.toFixed(1)}%, var(--accent-tint), transparent 68%)`;
          }
        });
      }
    };

    if (finePointer) {
      window.addEventListener("mousemove", onMove, { passive: true });
    }

    return () => {
      alive = false;
      revertCtx?.();
      cancelAnimationFrame(rafId);
      if (finePointer) window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle technical dotted grid */}
      <div
        className="absolute inset-0 opacity-90"
        style={{
          backgroundImage: "radial-gradient(var(--grid-dot) 1.25px, transparent 1.25px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse 85% 85% at 50% 45%, #000 55%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 85% at 50% 45%, #000 55%, transparent 100%)",
        }}
      />

      {/* Animated orange gradient mesh */}
      <div ref={meshRef} className="absolute -inset-12 will-change-transform">
        <div
          className="absolute -left-24 top-[6%] h-[42vw] max-h-140 w-[42vw] max-w-140 rounded-full opacity-50 blur-2xl md:blur-3xl md:motion-safe:animate-[meshDriftA_18s_ease-in-out_infinite]"
          style={{
            background:
              "radial-gradient(circle, rgba(249, 115, 22, 0.22) 0%, rgba(255, 179, 71, 0.08) 48%, transparent 72%)",
          }}
        />
        <div
          className="absolute -right-24 top-[36%] h-[46vw] max-h-150 w-[46vw] max-w-150 rounded-full opacity-45 blur-2xl md:blur-3xl md:motion-safe:animate-[meshDriftB_22s_ease-in-out_infinite]"
          style={{
            background:
              "radial-gradient(circle, rgba(255, 179, 71, 0.2) 0%, rgba(249, 115, 22, 0.07) 50%, transparent 72%)",
          }}
        />
        <div
          className="absolute bottom-[-8%] left-[28%] h-[38vw] max-h-120 w-[38vw] max-w-120 rounded-full opacity-35 blur-2xl md:blur-3xl md:motion-safe:animate-[meshDriftA_24s_ease-in-out_infinite]"
          style={{
            background:
              "radial-gradient(circle, rgba(194, 65, 12, 0.16) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Mouse-following spotlight (desktop fine pointer) */}
      <div ref={spotRef} className="absolute inset-0 transition-opacity duration-500" />
    </div>
  );
}
