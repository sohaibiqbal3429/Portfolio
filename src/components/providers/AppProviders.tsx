'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CustomCursor from '@/components/ui/CustomCursor';
import AmbientField from '@/components/motion/AmbientField';
import { useReducedMotion } from '@/hooks/useAnimation';

gsap.registerPlugin(ScrollTrigger);

export default function AppProviders({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      autoRaf: false,
      anchors: true,
      lerp: 0.085,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);

    return () => {
      window.removeEventListener('load', refresh);
      gsap.ticker.remove(ticker);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return (
    <>
      <CustomCursor />
      <AmbientField />
      <div className="grain" aria-hidden="true" />
      {children}
    </>
  );
}
