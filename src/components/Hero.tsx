'use client';

import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import Image from 'next/image';
import HeroNetwork from '@/components/ui/HeroNetwork';
import Magnetic from '@/components/ui/Magnetic';
import { useReducedMotion } from '@/hooks/useAnimation';

const name = 'Muhammad Sohaib Iqbal';

export default function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="home" className="relative flex min-h-screen items-end overflow-hidden pt-24 pb-16 md:items-center md:pb-0">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(224,161,90,0.16),transparent_32%),radial-gradient(circle_at_80%_70%,rgba(196,132,58,0.1),transparent_28%)]" />
      <HeroNetwork />
      <div className="absolute inset-0 bg-gradient-to-b from-[#100e0c]/20 via-transparent to-[#100e0c]" />

      <div className="shell relative z-10 grid items-end gap-12 py-10 md:grid-cols-[1.4fr_0.6fr] md:items-center">
        <div>
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="kicker mb-6"
          >
            Full Stack Developer · Islamabad / Rawalpindi
          </motion.p>

          <h1
            aria-label={name}
            className="display-title max-w-4xl text-[14vw] text-foreground sm:text-7xl lg:text-[6.4rem]"
          >
            {name.split(' ').map((word, wordIndex) => (
              <span key={word}>
                <span className="mr-[0.28em] inline-block overflow-hidden align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={reducedMotion ? false : { y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, delay: 0.12 + wordIndex * 0.1, ease: [0.22, 1, 0.36, 1] }}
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
            Building scalable systems that feel simple. React, Next.js, Node.js, TypeScript, MongoDB, and AWS — with motion and product care.
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.58 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Magnetic>
              <a href="#projects" className="amber-btn">
                View work
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="ghost-btn">
                Start a project
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="relative mx-auto w-48 sm:w-56 md:w-full md:max-w-xs"
        >
          <div className="absolute -inset-3 rounded-[2rem] border border-amber/25" />
          <div className="relative aspect-[3/4] overflow-hidden rounded-[1.6rem] border border-white/10">
            <Image
              src="/images/Muhammad-Sohaib.png"
              alt="Muhammad Sohaib Iqbal"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 220px, 320px"
            />
          </div>
          <div className="mt-4 flex items-center justify-between text-xs tracking-[0.18em] text-muted uppercase">
            <span>Available</span>
            <span className="text-amber">2+ years</span>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-muted md:flex md:flex-col md:items-center md:gap-2"
        aria-label="Scroll to about"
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
