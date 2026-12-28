'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { preloaderBeats, beatAt } from '@/lib/motion/sequences';
import { scrambleFrame, scrambleCharset } from '@/lib/motion/text';
import { recipesForScene, sampleRecipe } from '@/lib/motion/recipes';
import { useReducedMotion } from '@/hooks/useAnimation';

export default function Preloader({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const recipes = recipesForScene('preloader');
  const show = visible && !reduced;

  useEffect(() => {
    if (reduced) {
      onDone();
      return;
    }

    const started = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - started) / 1600);
      setProgress(t);
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onDone();
        }, 180);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onDone, reduced]);

  const beat = beatAt(preloaderBeats, progress * 1.5);
  const title = scrambleFrame('SOHAIB IQBAL', progress, scrambleCharset('luxury'), 4);
  const recipeLift = recipes[0] ? sampleRecipe(recipes[0], progress) : progress;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-end bg-[#0c0a08] px-6 py-10 md:px-12"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="w-full">
            <p className="kicker mb-6">Studio load</p>
            <p className="display-title text-5xl md:text-7xl">{title}</p>
            <div className="mt-8 h-px w-full bg-white/10">
              <div className="h-px bg-amber" style={{ width: `${progress * 100}%` }} />
            </div>
            <div className="mt-4 flex items-center justify-between text-xs tracking-[0.2em] text-muted uppercase">
              <span>{beat.label}</span>
              <span>{Math.round(progress * 100)}%</span>
            </div>
            <p className="mt-3 text-sm text-muted" style={{ opacity: 0.45 + recipeLift * 0.55 }}>
              {beat.detail}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
