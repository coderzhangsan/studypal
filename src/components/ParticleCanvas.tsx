import { useRef, useEffect, useCallback } from 'react';

const PARTICLE_COUNT = 150;
const MIN_RADIUS = 1;
const MAX_RADIUS = 3;
const MIN_OPACITY = 0.1;
const MAX_OPACITY = 0.4;

interface Particle {
  x: number;
  y: number;
  radius: number;
  opacity: number;
}

function generateParticles(width: number, height: number): Particle[] {
  const particles: Particle[] = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: MIN_RADIUS + Math.random() * (MAX_RADIUS - MIN_RADIUS),
      opacity: MIN_OPACITY + Math.random() * (MAX_OPACITY - MIN_OPACITY),
    });
  }
  return particles;
}

function drawParticles(
  ctx: CanvasRenderingContext2D,
  particles: Particle[],
  isDark: boolean,
) {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  const color = isDark ? '255, 255, 255' : '0, 0, 0';

  for (const p of particles) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${color}, ${p.opacity})`;
    ctx.fill();
  }
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const dark = document.documentElement.classList.contains('dark');
    particlesRef.current = generateParticles(rect.width, rect.height);
    drawParticles(ctx, particlesRef.current, dark);
  }, []);

  useEffect(() => {
    render();

    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (
          m.attributeName === 'class' &&
          m.target === document.documentElement
        ) {
          render();
          break;
        }
      }
    });

    observer.observe(document.documentElement, { attributes: true });

    let debounceTimer: ReturnType<typeof setTimeout>;

    const handleResize = () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(render, 200);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      clearTimeout(debounceTimer);
    };
  }, [render]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-10 w-full h-full"
      aria-hidden="true"
    />
  );
}
