"use client";

import { useEffect, useRef } from "react";

/**
 * پس‌زمینه‌های ثابت — لایه‌ی هر تم با opacity کراس‌فید می‌شود
 * به‌همراه باران ماتریکس (فقط تم امنیت) و خطوط اسکن CRT
 */
export default function BackgroundFX() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const fontSize = 16;
    let cols = 0;
    let drops: number[] = [];
    let cleared = false;
    const chars =
      "01アイウエオカキクケコサシスセソ<>{}[]#$%&*+-/=".split("");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      cols = Math.floor(canvas.width / fontSize);
      drops = Array.from({ length: cols }, () => Math.random() * -60);
    };
    resize();
    window.addEventListener("resize", resize);

    let last = 0;
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      const active = document.documentElement.dataset.theme === "sec";
      if (!active) {
        if (!cleared) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          cleared = true;
        }
        return;
      }
      cleared = false;
      if (t - last < 55) return; // کنترل فریم‌ریت
      last = t;

      ctx.fillStyle = "rgba(2, 8, 5, 0.14)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = `${fontSize}px monospace`;
      for (let i = 0; i < cols; i++) {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillStyle =
          Math.random() > 0.975 ? "#d9ffe9" : "#1eb365";
        ctx.fillText(ch, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975)
          drops[i] = 0;
        drops[i]++;
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <>
      <div className="bgfx" aria-hidden="true">
        <div className="bg-layer bg-layer-home" />
        <div className="bg-layer bg-layer-web" />
        <div className="bg-layer bg-layer-sec" />
        <div className="bg-layer bg-layer-edu" />
        <div className="bg-layer bg-layer-py" />
        <div className="bg-layer bg-layer-net" />
        <div className="bg-layer bg-layer-work" />
        <div className="bg-layer bg-layer-final" />
      </div>
      <canvas ref={canvasRef} className="matrix-canvas" aria-hidden="true" />
      <div className="scanlines" aria-hidden="true" />
    </>
  );
}
