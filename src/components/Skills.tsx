'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'Auth'],
  },
  {
    title: 'Mobile',
    skills: ['React Native', 'Cross-platform Apps'],
  },
  {
    title: 'Cloud & DevOps',
    skills: ['AWS', 'CI/CD', 'Nginx', 'Docker', 'Git'],
  },
  {
    title: 'Tools',
    skills: ['Cursor', 'VS Code', 'Postman', 'Agile'],
  },
];

export default function Skills() {
  const [active, setActive] = useState(skillCategories[0].title);
  const current = useMemo(
    () => skillCategories.find((category) => category.title === active) ?? skillCategories[0],
    [active]
  );

  return (
    <section id="skills" className="section-pad relative bg-[#14110e]">
      <div className="shell">
        <p className="kicker mb-5">Skills</p>
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="display-title max-w-xl text-5xl md:text-6xl">A living system, not a logo wall.</h2>
          <p className="max-w-sm text-muted">
            Hover a discipline to light the stack around it. Each node is a tool I use to ship production work.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col gap-2">
            {skillCategories.map((category) => {
              const selected = category.title === active;
              return (
                <button
                  key={category.title}
                  type="button"
                  onMouseEnter={() => setActive(category.title)}
                  onFocus={() => setActive(category.title)}
                  onClick={() => setActive(category.title)}
                  className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-left transition-all ${
                    selected
                      ? 'border-amber/50 bg-amber/10 text-foreground'
                      : 'border-white/10 text-muted hover:border-white/20 hover:text-foreground'
                  }`}
                >
                  <span className="text-lg">{category.title}</span>
                  <span className="text-xs tracking-[0.2em] uppercase">{category.skills.length} nodes</span>
                </button>
              );
            })}
          </div>

          <div className="panel relative min-h-[340px] overflow-hidden rounded-[1.8rem] p-6 md:p-8">
            <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
              {current.skills.map((skill, index) => {
                const x = 18 + (index % 3) * 32;
                const y = 28 + Math.floor(index / 3) * 28;
                return (
                  <line
                    key={skill}
                    x1="50%"
                    y1="50%"
                    x2={`${x}%`}
                    y2={`${y}%`}
                    stroke="rgba(224,161,90,0.28)"
                    strokeWidth="1"
                  />
                );
              })}
            </svg>

            <div className="relative z-10 flex h-full min-h-[280px] flex-col justify-between">
              <div className="mx-auto rounded-full border border-amber/40 bg-[#100e0c] px-5 py-2 text-sm tracking-[0.18em] text-amber uppercase">
                {current.title}
              </div>
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                {current.skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.04 }}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-foreground"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
