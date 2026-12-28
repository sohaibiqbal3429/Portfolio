'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useReducedMotion } from '@/hooks/useAnimation';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function CountUp({
  value,
  suffix = '',
  className = '',
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const node = ref.current;
      if (!node) return;
      if (reducedMotion) {
        node.textContent = `${value}${suffix}`;
        return;
      }

      const state = { n: 0 };
      gsap.to(state, {
        n: value,
        duration: 1.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: node,
          start: 'top 85%',
          once: true,
        },
        onUpdate: () => {
          node.textContent = `${Math.round(state.n)}${suffix}`;
        },
      });
    },
    { dependencies: [reducedMotion, suffix, value] }
  );

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  );
}
