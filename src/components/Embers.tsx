"use client";

import { useEffect, useRef } from "react";

/** Sparks drifting up from the forge. Stays still for people who prefer less motion. */
export default function Embers({ density = 1 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let w = 0, h = 0, raf = 0;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const size = () => {
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    window.addEventListener("resize", size);
    type E = { x: number; y: number; r: number; vy: number; vx: number; life: number; max: number; hue: number; ph: number };
    const spawn = (anywhere: boolean): E => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 10,
      r: 0.8 + Math.random() * 2.2,
      vy: 0.25 + Math.random() * 0.8,
      vx: (Math.random() - 0.5) * 0.3,
      life: 0,
      max: 300 + Math.random() * 500,
      hue: Math.random() < 0.15 ? 270 : 20 + Math.random() * 25,
      ph: Math.random() * Math.PI * 2,
    });
    // about one spark per 9,000 px² of hero, so big screens get as many as small ones
    const count = Math.round(Math.min(220, Math.max(50, (w * h) / 9000)) * density);
    const ps: E[] = Array.from({ length: count }, () => spawn(true));
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(c);
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        p.life++;
        p.y -= p.vy;
        p.x += p.vx + Math.sin((p.life + p.ph * 60) / 50) * 0.25;
        const t = p.life / p.max;
        if (t >= 1 || p.y < -10) {
          ps[i] = spawn(false);
          continue;
        }
        const a = Math.sin(t * Math.PI) * 0.9;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
        const light = p.hue > 200 ? 70 : 60;
        g.addColorStop(0, `hsla(${p.hue},100%,${light + 20}%,${a})`);
        g.addColorStop(0.3, `hsla(${p.hue},100%,${light}%,${a * 0.45})`);
        g.addColorStop(1, `hsla(${p.hue},100%,${light}%,0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 5, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    tick();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", size);
    };
  }, [density]);
  return <canvas ref={ref} className="embers" aria-hidden />;
}
