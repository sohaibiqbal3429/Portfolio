'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import CountUp from '@/components/ui/CountUp';
import Magnetic from '@/components/ui/Magnetic';
import { useReducedMotion } from '@/hooks/useAnimation';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const paragraphs = [
  "I'm a Full Stack Developer with about two years of hands-on experience building scalable web and mobile applications. Based in Islamabad/Rawalpindi, I design systems that stay calm under load and feel simple to the people using them.",
  'My work spans React and Next.js interfaces, Node.js and Express APIs, MongoDB data models, React Native apps, and AWS deployment with CI/CD. I care about architecture that a team can still understand six months later.',
  'I write clean, maintainable code, review with intent, and use modern tools such as Cursor to move faster without lowering the bar.',
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.from('.about-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section id="about" ref={sectionRef} className="section-pad relative">
      <div className="shell grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="about-reveal grid grid-cols-2 gap-4">
          <div className="relative aspect-[3/4] overflow-hidden rounded-[1.4rem] border border-white/10">
            <Image
              src="/images/Muhammad-Sohaib.png"
              alt="Muhammad Sohaib Iqbal, professional portrait"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 45vw, 240px"
            />
          </div>
          <div className="relative mt-10 aspect-[3/4] overflow-hidden rounded-[1.4rem] border border-white/10">
            <Image
              src="/images/Muhammad-Sohaib(2).png"
              alt="Muhammad Sohaib Iqbal, casual portrait"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 45vw, 240px"
            />
          </div>
        </div>

        <div>
          <p className="kicker about-reveal mb-5">About</p>
          <h2 className="display-title about-reveal mb-8 text-5xl md:text-6xl">
            Systems first.
            <span className="block text-amber">Clarity always.</span>
          </h2>
          <div className="space-y-5">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="about-reveal max-w-2xl text-base leading-8 text-muted md:text-lg">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="about-reveal mt-10 grid grid-cols-3 gap-4 border-y border-white/10 py-6">
            {[
              { value: 2, suffix: '+', label: 'Years' },
              { value: 50, suffix: '+', label: 'Projects' },
              { value: 30, suffix: '+', label: 'Technologies' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="display-title text-4xl text-amber md:text-5xl">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-xs tracking-[0.18em] text-muted uppercase">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="about-reveal mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <a href="#contact" className="amber-btn">
                Let&apos;s talk
              </a>
            </Magnetic>
            <Magnetic>
              <a href="/Muhammad_Sohaib_CV.pdf" download className="ghost-btn">
                Download CV
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
