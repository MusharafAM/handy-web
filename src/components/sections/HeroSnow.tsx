'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speed: number;
  drift: number;
  driftOffset: number;
  opacity: number;
  color: string;
}

const COLORS = [
  '0, 166, 156',   // teal-500
  '110, 224, 212', // teal-300
  '0, 122, 168',   // blue-500
  '75, 166, 210',  // blue-400
];

function createParticle(width: number, height: number, fromTop = false): Particle {
  return {
    x: Math.random() * width,
    y: fromTop ? Math.random() * -height : Math.random() * height,
    size: Math.random() * 3 + 1.5,
    speed: Math.random() * 0.6 + 0.25,
    drift: Math.random() * 0.4 - 0.2,
    driftOffset: Math.random() * Math.PI * 2,
    opacity: Math.random() * 0.18 + 0.06,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  };
}

export default function HeroSnow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let rafId: number;
    let frame = 0;

    function resize() {
      const rect = canvas!.parentElement!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.scale(dpr, dpr);
      particles = Array.from({ length: 260 }, () => createParticle(width, height));
    }

    function draw() {
      ctx!.clearRect(0, 0, width, height);
      frame++;

      for (const p of particles) {
        p.y += p.speed;
        p.x += p.drift + Math.sin(frame * 0.012 + p.driftOffset) * 0.3;

        if (p.y > height + 10) {
          p.y = -10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx!.globalAlpha = p.opacity;
        ctx!.fillStyle = `rgb(${p.color})`;
        ctx!.fillRect(
          Math.round(p.x - p.size / 2),
          Math.round(p.y - p.size / 2),
          Math.round(p.size),
          Math.round(p.size),
        );
      }

      ctx!.globalAlpha = 1;
      rafId = requestAnimationFrame(draw);
    }

    resize();
    draw();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement!);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
