'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useAnimation';

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  label?: string;
};

const LABELS = ['React', 'Next.js', 'Node', 'MongoDB', 'AWS', 'TypeScript'];

export default function HeroNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let running = true;
    const mouse = { x: -9999, y: -9999 };
    const nodes: Node[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent?.clientWidth ?? window.innerWidth;
      height = parent?.clientHeight ?? window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const seed = () => {
      nodes.length = 0;
      const count = width < 768 ? 28 : 46;
      for (let i = 0; i < count; i += 1) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          r: i < LABELS.length ? 2.4 : 1.4,
          label: LABELS[i],
        });
      }
    };

    const draw = () => {
      if (!running) return;
      context.clearRect(0, 0, width, height);

      for (const node of nodes) {
        if (!reducedMotion) {
          node.x += node.vx;
          node.y += node.vy;
          const dx = mouse.x - node.x;
          const dy = mouse.y - node.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 160) {
            node.x -= dx * 0.004;
            node.y -= dy * 0.004;
          }
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        }

        for (const other of nodes) {
          if (other === node) continue;
          const distance = Math.hypot(node.x - other.x, node.y - other.y);
          if (distance < 150) {
            const alpha = 1 - distance / 150;
            context.strokeStyle = `rgba(224, 161, 90, ${alpha * 0.28})`;
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(node.x, node.y);
            context.lineTo(other.x, other.y);
            context.stroke();
          }
        }

        context.beginPath();
        context.fillStyle = node.label ? 'rgba(236, 192, 125, 0.95)' : 'rgba(243, 238, 230, 0.55)';
        context.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        context.fill();

        if (node.label) {
          context.fillStyle = 'rgba(243, 238, 230, 0.62)';
          context.font = '11px Outfit, sans-serif';
          context.fillText(node.label, node.x + 8, node.y - 8);
        }
      }

      if (!reducedMotion) {
        frame = requestAnimationFrame(draw);
      }
    };

    const onMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
    };

    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    resize();
    seed();
    draw();

    const observer = new ResizeObserver(() => {
      resize();
      seed();
      if (reducedMotion) draw();
    });
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    window.addEventListener('mousemove', onMove, { passive: true });
    canvas.addEventListener('mouseleave', onLeave);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('mouseleave', onLeave);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
