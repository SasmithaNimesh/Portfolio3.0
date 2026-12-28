import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseAlpha: number;
  color: string;
  oscSpeed: number;
  oscRadius: number;
  angle: number;
}

/**
 * Calm floating embers for the Exploration section.
 * The render loop only runs while the canvas is on screen, and reduced-motion
 * visitors get a single static composition instead of a continuous animation.
 */
export const ExplorationParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;

    const particleCount = reducedMotion ? 22 : 38;
    const particles: Particle[] = [];
    const colors = ['#65FF00', '#FFFFFF', '#D4D8CF'];

    const seedParticles = () => {
      particles.length = 0;
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.2, // very slow calm drift
          vy: -Math.random() * 0.25 - 0.05, // gentle upward floating
          size: Math.random() * 2.2 + 0.6,
          baseAlpha: Math.random() * 0.35 + 0.1,
          color: colors[Math.floor(Math.random() * colors.length)],
          oscSpeed: Math.random() * 0.015 + 0.005,
          oscRadius: Math.random() * 0.8 + 0.2,
          angle: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      seedParticles();
      if (reducedMotion) drawStatic();
    };

    let mouseX = -1000;
    let mouseY = -1000;

    const onMouseMove = (e: MouseEvent) => {
      if (reducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.save();
        ctx.globalAlpha = p.baseAlpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Calm sinusoidal wave motion
        p.angle += p.oscSpeed;
        p.x += p.vx + Math.cos(p.angle) * p.oscRadius * 0.4;
        p.y += p.vy;

        // Gentle, soft push from mouse with smooth damping
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 140) {
          const force = (140 - dist) / 140;
          p.x += (dx / dist) * force * 1.2;
          p.y += (dy / dist) * force * 1.2;
        }

        // Loop bounds smoothly
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Draw particle with soft halo
        ctx.save();
        ctx.globalAlpha = p.baseAlpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (reducedMotion || animationFrameId) return;
      animationFrameId = requestAnimationFrame(render);
    };

    const stopLoop = () => {
      if (!animationFrameId) return;
      cancelAnimationFrame(animationFrameId);
      animationFrameId = 0;
    };

    resize();

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries[0]?.isIntersecting ?? true;
              if (isVisible) startLoop();
              else stopLoop();
            },
            { rootMargin: '120px' }
          )
        : null;

    if (observer) observer.observe(canvas);
    else startLoop();

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      stopLoop();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-80"
    />
  );
};
