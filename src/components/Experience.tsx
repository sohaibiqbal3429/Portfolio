'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useReducedMotion } from '@/hooks/useAnimation';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const experiences = [
  {
    title: 'Full Stack Developer',
    company: 'Chatter Labs',
    type: 'Full-time',
    location: 'Rawalpindi, Pakistan',
    period: 'May 2025 – Present',
    description: [
      'Built full-stack web applications using React, Node.js, and Express.',
      'Designed and integrated RESTful APIs, authentication systems, and optimized backend performance.',
      'Collaborated on frontend architecture and clean UI design.',
    ],
    current: true,
  },
  {
    title: 'Backend Developer (Internship)',
    company: 'EZITECH',
    type: 'Internship',
    location: 'Rawalpindi, Pakistan',
    period: 'March 2025 – May 2025',
    description: [
      'Developed backend services and REST APIs with Node.js + Express.',
      'Worked with MongoDB, API design, and error handling.',
    ],
    current: false,
  },
  {
    title: 'Full Stack Developer (Internship)',
    company: 'PNY Trainings',
    type: 'Internship',
    location: 'Rawalpindi, Pakistan',
    period: 'August 2024 – February 2025',
    description: [
      'Built full-stack features using React + Node.js/Express.',
      'Developed responsive UIs and integrated them with backend APIs.',
    ],
    current: false,
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [open, setOpen] = useState(0);

  useGSAP(
    () => {
      if (reducedMotion || !lineRef.current) return;
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 70%',
            scrub: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section id="experience" ref={sectionRef} className="section-pad relative">
      <div className="shell">
        <p className="kicker mb-5">Experience</p>
        <h2 className="display-title mb-14 max-w-2xl text-5xl md:text-6xl">A short timeline with real production work.</h2>

        <div className="relative pl-8 md:pl-0">
          <div className="absolute top-0 bottom-0 left-[7px] w-px bg-white/10 md:left-1/2" />
          <div
            ref={lineRef}
            className="absolute top-0 bottom-0 left-[7px] w-px origin-top bg-amber md:left-1/2"
          />

          <div className="space-y-8">
            {experiences.map((exp, index) => {
              const expanded = open === index;
              return (
                <article
                  key={`${exp.company}-${exp.period}`}
                  className={`relative md:grid md:grid-cols-2 md:gap-16 ${index % 2 === 1 ? 'md:text-right' : ''}`}
                >
                  <span className="absolute top-6 left-[-29px] h-3.5 w-3.5 rounded-full border border-amber bg-[#100e0c] md:left-1/2 md:-translate-x-1/2" />
                  <div className={index % 2 === 1 ? 'md:col-start-2' : ''}>
                    <button
                      type="button"
                      onClick={() => setOpen(expanded ? -1 : index)}
                      className="panel w-full rounded-[1.4rem] p-6 text-left transition-colors hover:border-amber/30"
                    >
                      <div className={`flex items-start justify-between gap-4 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                        <div>
                          <p className="text-xs tracking-[0.2em] text-amber uppercase">{exp.type}</p>
                          <h3 className="mt-2 text-2xl text-foreground">{exp.title}</h3>
                          <p className="mt-1 text-muted">{exp.company}</p>
                        </div>
                        {exp.current && (
                          <span className="rounded-full border border-amber/30 px-3 py-1 text-xs text-amber">Current</span>
                        )}
                      </div>
                      <div className={`mt-4 flex flex-wrap gap-4 text-sm text-muted ${index % 2 === 1 ? 'md:justify-end' : ''}`}>
                        <span>{exp.period}</span>
                        <span>{exp.location}</span>
                      </div>
                      <div
                        className={`grid transition-all duration-500 ${
                          expanded ? 'mt-5 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <ul className="space-y-2 overflow-hidden text-sm leading-7 text-muted">
                          {exp.description.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
