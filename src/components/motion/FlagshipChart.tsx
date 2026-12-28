'use client';

import { useEffect, useRef } from 'react';
import { mountFlagshipScene } from '@/lib/motion/choreography/flagshipScene';
import { useReducedMotion } from '@/hooks/useAnimation';

export default function FlagshipChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const scene = mountFlagshipScene(canvas, reduced);
    return () => scene.stop();
  }, [reduced]);

  return (
    <div className="relative h-[280px] w-full overflow-hidden rounded-[1.4rem] md:h-[360px]">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        aria-label="Animated Signal School practice chart"
      />
    </div>
  );
}
