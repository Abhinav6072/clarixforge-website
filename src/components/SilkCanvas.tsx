"use client";

import { useEffect, useRef } from "react";

export function SilkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    let time = 0;
    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointer.tx = (e.clientX - rect.left) / rect.width;
      pointer.ty = (e.clientY - rect.top) / rect.height;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });

    const ribbons = [
      { amp: 56, freq: 0.0022, speed: 0.011, yRatio: 0.42, alpha: 0.14, color: "232, 155, 60" },
      { amp: 74, freq: 0.0017, speed: 0.0085, yRatio: 0.54, alpha: 0.1, color: "245, 199, 126" },
      { amp: 44, freq: 0.0029, speed: 0.014, yRatio: 0.65, alpha: 0.08, color: "247, 245, 240" },
      { amp: 88, freq: 0.0013, speed: 0.0065, yRatio: 0.34, alpha: 0.07, color: "180, 105, 30" },
    ];

    const render = () => {
      time += 1;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Subtle warm ambient spotlight following pointer
      const gx = width * (0.35 + pointer.x * 0.38);
      const gy = height * (0.2 + pointer.y * 0.45);
      const rad = ctx.createRadialGradient(gx, gy, 10, gx, gy, Math.max(width, height) * 0.65);
      rad.addColorStop(0, "rgba(232, 155, 60, 0.14)");
      rad.addColorStop(0.45, "rgba(245, 199, 126, 0.05)");
      rad.addColorStop(1, "rgba(9, 9, 11, 0)");
      ctx.fillStyle = rad;
      ctx.fillRect(0, 0, width, height);

      // Flowing silk ribbons
      for (let r = 0; r < ribbons.length; r++) {
        const rb = ribbons[r];
        ctx.beginPath();
        const baseY = height * rb.yRatio + (pointer.y - 0.5) * 38;
        ctx.moveTo(0, height);

        for (let x = 0; x <= width + 24; x += 24) {
          const wave1 = Math.sin(x * rb.freq + time * rb.speed + r * 1.4) * rb.amp;
          const wave2 = Math.cos(x * rb.freq * 0.65 - time * rb.speed * 0.7) * (rb.amp * 0.45);
          const pull = Math.exp(-Math.pow((x / Math.max(1, width) - pointer.x) * 3.2, 2)) * ((pointer.y - 0.5) * 44);
          ctx.lineTo(x, baseY + wave1 + wave2 + pull);
        }

        ctx.lineTo(width, height);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, baseY - rb.amp, width, height);
        grad.addColorStop(0, `rgba(${rb.color}, ${rb.alpha})`);
        grad.addColorStop(0.6, `rgba(${rb.color}, ${rb.alpha * 0.35})`);
        grad.addColorStop(1, "rgba(9, 9, 11, 0)");
        ctx.fillStyle = grad;
        ctx.fill();

        // Silk edge sheen
        ctx.beginPath();
        for (let x = 0; x <= width + 24; x += 24) {
          const wave1 = Math.sin(x * rb.freq + time * rb.speed + r * 1.4) * rb.amp;
          const wave2 = Math.cos(x * rb.freq * 0.65 - time * rb.speed * 0.7) * (rb.amp * 0.45);
          const pull = Math.exp(-Math.pow((x / Math.max(1, width) - pointer.x) * 3.2, 2)) * ((pointer.y - 0.5) * 44);
          const y = baseY + wave1 + wave2 + pull;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${rb.color}, ${rb.alpha * 1.6})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-95"
    />
  );
}
