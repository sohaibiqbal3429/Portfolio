'use client';

import { useEffect, useRef } from 'react';
import { mountHeroScene, heroPointerFromEvent } from '@/lib/motion/choreography/heroScene';
import { useReducedMotion } from '@/hooks/useAnimation';

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const scene = mountHeroScene(canvas, reduced);

    const onMove = (event: MouseEvent) => {
      const point = heroPointerFromEvent(canvas, event);
      scene.setPointer(point.x, point.y);
    };
    const onLeave = () => scene.setPointer(-9999, -9999);

    window.addEventListener('mousemove', onMove, { passive: true });
    canvas.addEventListener('mouseleave', onLeave);
    return () => {
      scene.stop();
      window.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('mouseleave', onLeave);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}
