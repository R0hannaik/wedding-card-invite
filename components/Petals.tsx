"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/petals";

type Petal = { x: number; y: number; vx: number; vy: number; r: number; rot: number; vr: number; c: string; ph: number; burst: boolean; a: number };

const COLORS = ["#f3dfa6", "#d8b46a", "#e7a3a9", "#f7eee0", "#e69a1e", "#c94f6d"];

/** Full-screen canvas of falling marigold and rose petals. */
export default function Petals() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const cx = cv.getContext("2d");
    if (!cx) return;
    const reduce = prefersReducedMotion();
    let parts: Petal[] = [];
    let ambient = false;
    let W = 0;
    let H = 0;
    let raf = 0;

    const size = () => {
      const r = window.devicePixelRatio || 1;
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = W * r;
      cv.height = H * r;
      cx.setTransform(r, 0, 0, r, 0, 0);
    };

    const make = (burst: boolean, x?: number, y?: number): Petal => ({
      x: x ?? Math.random() * W,
      y: y ?? -20 - Math.random() * H * 0.3,
      vx: burst ? (Math.random() - 0.5) * 9 : (Math.random() - 0.5) * 0.6,
      vy: burst ? -Math.random() * 9 - 2 : 0.6 + Math.random() * 0.9,
      r: 3 + Math.random() * 4,
      rot: Math.random() * 6,
      vr: (Math.random() - 0.5) * 0.12,
      c: COLORS[(Math.random() * COLORS.length) | 0],
      ph: Math.random() * 6,
      burst,
      a: burst ? 0.95 : 0.4 + Math.random() * 0.3,
    });

    const tick = () => {
      raf = 0;
      cx.clearRect(0, 0, W, H);
      if (ambient) {
        const want = W < 600 ? 9 : 16;
        const amb = parts.filter((p) => !p.burst).length;
        if (amb < want && Math.random() < 0.08) parts.push(make(false));
      }
      parts = parts.filter((p) => p.y < H + 30 && p.x > -40 && p.x < W + 40);
      for (const p of parts) {
        if (p.burst) {
          p.vy = Math.min(2.2, p.vy + 0.18);
          p.vx *= 0.985;
        }
        p.ph += 0.03;
        p.x += p.vx + Math.sin(p.ph) * 0.5;
        p.y += p.vy;
        p.rot += p.vr;
        cx.save();
        cx.globalAlpha = p.a;
        cx.translate(p.x, p.y);
        cx.rotate(p.rot);
        cx.fillStyle = p.c;
        cx.beginPath();
        cx.ellipse(0, 0, p.r, p.r * 0.55 * Math.abs(Math.cos(p.ph * 1.3)) + 0.6, 0, 0, Math.PI * 2);
        cx.fill();
        cx.restore();
      }
      if (parts.length || ambient) loop();
    };
    const loop = () => {
      if (!raf && !document.hidden) raf = requestAnimationFrame(tick);
    };

    const onBurst = (e: Event) => {
      if (reduce) return;
      const { x, y, count } = (e as CustomEvent<{ x: number; y: number; count: number }>).detail;
      for (let i = 0; i < count; i++) parts.push(make(true, x, y));
      loop();
    };
    const onAmbient = () => {
      if (reduce) return;
      ambient = true;
      loop();
    };
    const onVisible = () => loop();

    size();
    window.addEventListener("resize", size);
    window.addEventListener("petals:burst", onBurst);
    window.addEventListener("petals:ambient", onAmbient);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
      window.removeEventListener("petals:burst", onBurst);
      window.removeEventListener("petals:ambient", onAmbient);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return <canvas id="petals" ref={ref} aria-hidden="true" />;
}
