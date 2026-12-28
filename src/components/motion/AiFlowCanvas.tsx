'use client';

import { useEffect, useRef } from 'react';
import { mountAiScene } from '@/lib/motion/choreography/aiScene';
import { useReducedMotion } from '@/hooks/useAnimation';

export default function AiFlowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const scene = mountAiScene(canvas, reduced);
    return () => scene.stop();
  }, [reduced]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}
