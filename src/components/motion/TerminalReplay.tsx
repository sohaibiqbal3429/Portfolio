'use client';

import { useEffect, useState } from 'react';
import { terminalFrames } from '@/lib/motion/canvas/typography';
import { typewriterSlice } from '@/lib/motion/text';
import { useReducedMotion } from '@/hooks/useAnimation';

export default function TerminalReplay() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(reduced ? terminalFrames.length : 0);
  const [progress, setProgress] = useState(reduced ? 1 : 0);

  useEffect(() => {
    if (reduced) return;
    const started = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const elapsed = (now - started) / 1000;
      const line = Math.min(terminalFrames.length - 1, Math.floor(elapsed / 0.85));
      const local = (elapsed / 0.85) % 1;
      setIndex(line);
      setProgress(local);
      if (line < terminalFrames.length - 1 || local < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setProgress(1);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  return (
    <div className="rounded-[1.2rem] border border-white/10 bg-[#0c0a08] p-5 font-mono text-sm leading-7">
      {terminalFrames.slice(0, index + 1).map((line, lineIndex) => (
        <p key={line} className={lineIndex === index ? 'text-amber' : 'text-muted'}>
          <span className="mr-2 text-amber/60">›</span>
          {lineIndex === index ? typewriterSlice(line, progress) : line}
        </p>
      ))}
    </div>
  );
}
