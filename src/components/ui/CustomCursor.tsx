'use client';

import { useEffect, useRef } from 'react';
import { usePointerFine, useReducedMotion } from '@/hooks/useAnimation';

export default function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const pointerFine = usePointerFine();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !pointerFine) {
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    document.documentElement.classList.add('has-custom-cursor');

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let hovering = false;
    let frame = 0;

    const onMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    };

    const onOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      hovering = Boolean(target?.closest('a, button, input, textarea, [data-cursor="hover"]'));
      ring.dataset.hover = hovering ? 'true' : 'false';
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    frame = requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      cancelAnimationFrame(frame);
    };
  }, [pointerFine, reducedMotion]);

  if (reducedMotion || !pointerFine) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[90] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber"
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        data-hover="false"
        className="pointer-events-none fixed top-0 left-0 z-[90] h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber/70 transition-[width,height,background-color,border-color] duration-200 data-[hover=true]:h-14 data-[hover=true]:w-14 data-[hover=true]:border-amber data-[hover=true]:bg-amber/10"
        aria-hidden="true"
      />
    </>
  );
}
