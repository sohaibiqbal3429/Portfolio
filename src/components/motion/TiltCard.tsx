'use client';

import { useRef } from 'react';
import { tiltFromPointer } from '@/lib/motion/gestures';
import { usePointerFine, useReducedMotion } from '@/hooks/useAnimation';

export default function TiltCard({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const fine = usePointerFine();

  const onMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !fine || !ref.current) return;
    const tilt = tiltFromPointer(event.clientX, event.clientY, ref.current.getBoundingClientRect(), 8);
    ref.current.style.transform = `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`;
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`transition-transform duration-200 will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
