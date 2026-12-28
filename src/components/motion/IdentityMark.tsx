'use client';

import { useEffect, useRef } from 'react';
import { AnimationLoop } from '@/lib/motion/raf';
import { createSurface, resizeSurface, clearSurface } from '@/lib/motion/canvas/context';
import { drawOrbits } from '@/lib/motion/canvas/orbits';
import { useReducedMotion } from '@/hooks/useAnimation';

export default function IdentityMark({ label = 'MS' }: { label?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const surface = createSurface(canvas);
    if (!surface) return;

    const layout = () => {
      const parent = canvas.parentElement;
      const width = Math.max(1, parent?.clientWidth ?? 240);
      const height = Math.max(1, parent?.clientHeight ?? 240);
      if (width === surface.width && height === surface.height) return;
      resizeSurface(surface, width, height);
    };

    const paint = (time: number) => {
      clearSurface(surface);
      drawOrbits(surface.context, surface.width / 2, surface.height * 0.42, time);
    };

    layout();
    const observer = new ResizeObserver(layout);
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    if (reduced) {
      paint(0);
      return () => observer.disconnect();
    }

    const loop = new AnimationLoop((time) => paint(time));
    loop.start();
    return () => {
      loop.stop();
      observer.disconnect();
    };
  }, [reduced]);

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#14110e]">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-6 flex flex-col items-center">
        <p className="display-title text-4xl text-foreground">{label}</p>
        <p className="mt-2 text-[10px] tracking-[0.24em] text-muted uppercase">Full stack · AI directed</p>
      </div>
    </div>
  );
}
