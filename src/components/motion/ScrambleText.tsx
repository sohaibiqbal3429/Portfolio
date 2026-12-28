'use client';

import { useEffect, useState } from 'react';
import { scrambleCharset, scrambleFrame } from '@/lib/motion/text';
import { useReducedMotion } from '@/hooks/useAnimation';

export default function ScrambleText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const [frame, setFrame] = useState(text);

  useEffect(() => {
    if (reduced) {
      return;
    }
    const started = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / 1100);
      setFrame(scrambleFrame(text, progress, scrambleCharset('luxury'), 8));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, text]);

  return <span className={className}>{reduced ? text : frame}</span>;
}
