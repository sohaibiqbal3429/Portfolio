'use client';

import { motion } from 'framer-motion';
import { useScrollProgress } from '@/hooks/useAnimation';

export function ScrollProgress() {
  const scrollProgress = useScrollProgress();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[100] h-[2px] origin-left bg-amber"
      style={{ scaleX: scrollProgress / 100 }}
      aria-label={`Scroll progress: ${Math.round(scrollProgress)}%`}
      role="progressbar"
      aria-valuenow={Math.round(scrollProgress)}
      aria-valuemin={0}
      aria-valuemax={100}
    />
  );
}
