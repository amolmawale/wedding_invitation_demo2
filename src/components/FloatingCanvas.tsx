import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  kind: 'gold' | 'petal' | 'spark';
  rotation: number;
  rotSpeed: number;
  color: string;
}

const PETAL_COLORS = [
  'rgba(245, 166, 35, 0.55)',
  'rgba(219, 98, 42, 0.45)',
  'rgba(186, 45, 68, 0.42)',
  'rgba(245, 223, 154, 0.5)',
];

export function FloatingCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles: Particle[] = [];
    const baseCount = width < 640 ? 28 : 48;

    for (let i = 0; i < baseCount; i++) {
      const isPetal = i % 3 === 0;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: isPetal ? 0.35 + Math.random() * 0.55 : -0.15 - Math.random() * 0.35,
        size: isPetal ? 4 + Math.random() * 4.5 : 1.2 + Math.random() * 2.2,
        alpha: 0.25 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        kind: isPetal ? 'petal' : 'gold',
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.025,
        color: isPetal
          ? PETAL_COLORS[i % PETAL_COLORS.length]
          : 'rgba(245, 223, 154, 0.75)',
      });
    }

    const sparks: Particle[] = [];
    let lastSparkTime = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastSparkTime < 28) return;
      lastSparkTime = now;
      if (sparks.length > 42) sparks.shift();
      sparks.push({
        x: e.clientX,
        y: e.clientY,
        vx: (Math.random() - 0.5) * 0.9,
        vy: -0.4 - Math.random() * 0.8,
        size: 1.5 + Math.random() * 2,
        alpha: 0.85,
        phase: Math.random() * Math.PI * 2,
        kind: 'spark',
        rotation: 0,
        rotSpeed: 0,
        color: 'rgba(255, 232, 163, 0.95)',
      });
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let tick = 0;
    const render = () => {
      tick += 0.016;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx + Math.sin(tick + p.phase) * 0.22;
        p.y += p.vy;
        p.rotation += p.rotSpeed;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        } else if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        if (p.kind === 'petal') {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          const twinkle = 0.5 + 0.5 * Math.sin(tick * 2.4 + p.phase);
          ctx.fillStyle = `rgba(245, 223, 154, ${p.alpha * twinkle})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= 0.024;
        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(245, 223, 154, ${s.alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
}
