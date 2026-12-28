'use client';

import { useEffect, useRef } from 'react';
import { mountAmbientScene } from '@/lib/motion/choreography/ambientScene';
import { useReducedMotion } from '@/hooks/useAnimation';

export default function AmbientField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const scene = mountAmbientScene(canvas, reduced);
    return () => scene.stop();
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-70"
      aria-hidden="true"
    />
  );
}
