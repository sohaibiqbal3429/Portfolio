'use client';

import { useCallback, useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Flagship from '@/components/Flagship';
import Marquee from '@/components/motion/Marquee';
import About from '@/components/About';
import AiWorkflow from '@/components/AiWorkflow';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Education from '@/components/Education';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Preloader from '@/components/motion/Preloader';
import { ScrollProgress } from '@/components/ui/Animations';

export default function Home() {
  const [ready, setReady] = useState(false);
  const handleReady = useCallback(() => setReady(true), []);

  return (
    <main className="relative">
      <Preloader onDone={handleReady} />
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-amber focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <div className={ready ? 'opacity-100 transition-opacity duration-500' : 'opacity-100'}>
        <Hero />
        <Marquee />
        <Flagship />
        <About />
        <AiWorkflow />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
