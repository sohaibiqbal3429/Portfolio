'use client';

import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import HeroCanvas from '@/components/motion/HeroCanvas';
import Magnetic from '@/components/ui/Magnetic';
import ScrambleText from '@/components/motion/ScrambleText';
import IdentityMark from '@/components/motion/IdentityMark';
import { useReducedMotion } from '@/hooks/useAnimation';
import { getPreset } from '@/lib/motion/presets';

const name = 'Muhammad Sohaib Iqbal';

export default function Hero() {
  const reducedMotion = useReducedMotion();
  const titlePreset = getPreset('heroTitle');

  return (
    <section id="home" className="relative flex min-h-screen items-end overflow-hidden pt-24 pb-16 md:items-center md:pb-0">
      <HeroCanvas />
      <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background" />

      <div className="shell relative z-10 grid items-end gap-12 py-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-center">
        <div>
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: getPreset('heroKicker').duration }}
            className="kicker mb-6"
          >
            Full Stack Developer · Islamabad / Rawalpindi
          </motion.p>

          <h1 aria-label={name} className="display-title max-w-4xl text-[13vw] text-foreground sm:text-7xl lg:text-[6.2rem]">
            {name.split(' ').map((word, wordIndex) => (
              <span key={word}>
                <span className="mr-[0.18em] inline-block overflow-hidden align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={reducedMotion ? false : { y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: titlePreset.duration,
                      delay: 0.12 + wordIndex * titlePreset.stagger,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
                {wordIndex < name.split(' ').length - 1 ? ' ' : null}
              </span>
            ))}
          </h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-6 max-w-xl text-lg text-muted md:text-xl"
          >
            <ScrambleText text="Building scalable systems that feel simple." /> React, Next.js, Node.js, TypeScript,
            MongoDB, and AWS — directed with AI, owned as an engineer.
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.58 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Magnetic>
              <a href="#flagship" className="amber-btn">
                See Signal School
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#ai" className="ghost-btn">
                How I work with AI
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="relative mx-auto w-52 sm:w-60 lg:w-full lg:max-w-xs"
        >
          <IdentityMark />
          <div className="mt-4 flex items-center justify-between text-xs tracking-[0.18em] text-muted uppercase">
            <span>Available</span>
            <span className="text-amber">2+ years</span>
          </div>
        </motion.div>
      </div>

      <a
        href="#flagship"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-muted md:flex md:flex-col md:items-center md:gap-2"
        aria-label="Scroll to flagship project"
      >
        <span className="text-[10px] tracking-[0.28em] uppercase">Scroll</span>
        <motion.span
          animate={reducedMotion ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={18} />
        </motion.span>
      </a>
    </section>
  );
}
