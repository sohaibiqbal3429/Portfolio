'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import { ExternalLink, LockKeyhole, X } from 'lucide-react';
import TiltCard from '@/components/motion/TiltCard';
import { projects, type Project } from '@/data/projects';

function ProjectVisual({ project }: { project: Project }) {
  if (project.images[0]) {
    return (
      <Image
        src={project.images[0]}
        alt={`${project.title} screenshot`}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, 55vw"
      />
    );
  }

  return (
    <div className="flex h-full min-h-[240px] w-full flex-col justify-end bg-[radial-gradient(circle_at_20%_20%,rgba(94,234,212,0.18),transparent_36%),#0b0f19] p-6">
      <p className="text-xs tracking-[0.22em] text-amber uppercase">Flagship</p>
      <p className="display-title mt-3 text-4xl">Signal School</p>
      <p className="mt-2 text-sm text-muted">Learn · Paper trade · Review</p>
    </div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<number | null>(null);
  const project = selected !== null ? projects[selected] : null;
  const rest = projects.filter((item) => !item.featured);

  useEffect(() => {
    if (selected === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <section id="projects" className="section-pad relative bg-[#14110e]">
      <div className="shell">
        <p className="kicker mb-5">Projects</p>
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="display-title max-w-2xl text-5xl md:text-6xl">Selected work, led by Signal School.</h2>
          <p className="max-w-sm text-muted">Open a project to see the product, the stack, and the system behind it.</p>
        </div>

        <div className="space-y-6">
          {projects.map((item, index) => (
            <TiltCard key={item.title}>
              <motion.button
                type="button"
                onClick={() => setSelected(index)}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55, delay: index * 0.05 }}
                className={`group grid w-full overflow-hidden rounded-[1.6rem] border text-left transition-colors md:grid-cols-[1.1fr_0.9fr] ${
                  item.featured
                    ? 'border-amber/40 bg-[#0d1118] hover:border-amber/70'
                    : 'border-white/10 bg-[#100e0c] hover:border-amber/35'
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[280px]">
                  <ProjectVisual project={item} />
                </div>
                <div className="flex flex-col justify-center p-6 md:p-8">
                  <p className="text-xs tracking-[0.22em] text-amber uppercase">
                    {item.featured ? 'Flagship · 01' : `0${index + 1}`}
                  </p>
                  <h3 className="display-title mt-3 text-4xl">{item.title}</h3>
                  <p className="mt-2 text-muted">{item.subtitle}</p>
                  <p className="mt-4 line-clamp-3 text-sm leading-7 text-muted">{item.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.techStack.map((tech) => (
                      <span key={tech} className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="mt-6 text-sm text-amber">Open case study</span>
                </div>
              </motion.button>
            </TiltCard>
          ))}
        </div>

        <p className="sr-only">{rest.length} additional case studies follow the flagship.</p>
      </div>

      <AnimatePresence>
        {project && selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 p-3 backdrop-blur-md md:items-center md:p-8"
            onClick={() => setSelected(null)}
            data-lenis-prevent
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[1.6rem] border border-white/10 bg-[#14110e]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#14110e]/95 px-5 py-4 backdrop-blur">
                <div>
                  <p className="text-xs tracking-[0.2em] text-amber uppercase">Case study</p>
                  <h3 className="text-2xl">{project.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full border border-white/10 p-2 text-muted hover:text-foreground"
                  aria-label="Close case study"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="grid gap-8 p-5 md:grid-cols-[1.1fr_0.9fr] md:p-8">
                <div className="relative aspect-video overflow-hidden rounded-[1.2rem] border border-white/10">
                  <ProjectVisual project={project} />
                </div>
                <div>
                  <p className="text-muted">{project.subtitle}</p>
                  <p className="mt-4 leading-7 text-foreground/90">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stats.map((stat) => (
                      <span key={stat} className="rounded-full border border-amber/25 px-3 py-1 text-xs text-amber">
                        {stat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-5 pb-8 md:px-8">
                <p className="mb-4 text-xs tracking-[0.2em] text-muted uppercase">Architecture</p>
                <div className="grid gap-3 md:grid-cols-4">
                  {project.architecture.map((layer, index) => (
                    <div key={layer} className="relative rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-xs text-amber">0{index + 1}</p>
                      <p className="mt-2 text-sm">{layer}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#contact" className="amber-btn" onClick={() => setSelected(null)}>
                    Discuss a similar project
                  </a>
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="ghost-btn">
                      <ExternalLink size={16} /> Live site
                    </a>
                  )}
                  {project.codeUrl && (
                    <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="ghost-btn">
                      <ExternalLink size={16} /> View code
                    </a>
                  )}
                </div>
                {project.sourceNotice && (
                  <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber/20 bg-amber/5 px-4 py-3 text-sm text-muted">
                    <LockKeyhole size={18} className="mt-0.5 shrink-0 text-amber" />
                    <p>{project.sourceNotice}</p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
