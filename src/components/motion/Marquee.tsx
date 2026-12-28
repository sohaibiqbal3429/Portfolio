'use client';

import { marqueeItems } from '@/lib/motion/sequences';
import { useReducedMotion } from '@/hooks/useAnimation';

export default function Marquee() {
  const reduced = useReducedMotion();
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-[#14110e] py-4">
      <div className={`flex w-max gap-10 ${reduced ? '' : 'marquee-track'}`}>
        {items.map((item, index) => (
          <span key={`${item}-${index}`} className="text-sm tracking-[0.28em] text-muted uppercase">
            {item}
            <span className="ml-10 text-amber">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
