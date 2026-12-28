'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import { ExternalLink, LockKeyhole, X } from 'lucide-react';

const projects = [
  {
    title: 'ChatterLab CRM',
    subtitle: 'Customer Relationship Management',
    description:
      'High-performance CRM platform with dashboard, client management, appointments, billing, and analytics. Features smart appointment scheduling, real-time analytics, integrated billing, and third-party integrations.',
    stats: ['Modern UI/UX', 'Real-time Analytics', 'Integrated Billing'],
    techStack: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Charts'],
    images: ['/images/CRM.png'],
    liveUrl: '',
    codeUrl: '',
    sourceNotice: 'The source code is a private company asset and is not publicly available.',
    architecture: ['Dashboard UI', 'Next.js app', 'Node APIs', 'MongoDB'],
  },
  {
    title: 'ReelFlix',
    subtitle: 'Mobile App + Admin CMS',
    description:
      'Full React Native mobile application for short-form video content (Reels) with a professional Admin Panel (CMS). Features user app with featured/trending content, video catalog, and a powerful admin dashboard for content management.',
    stats: ['53,000+ Views', '180,000 Watch Minutes', 'High Engagement'],
    techStack: ['React Native', 'Node.js', 'MongoDB', 'Admin Dashboard'],
    images: ['/images/reelflix.png'],
    liveUrl: '',
    codeUrl: 'https://github.com/sohaibiqbal3429/Reelflix',
    sourceNotice: '',
    architecture: ['React Native', 'Admin CMS', 'Node APIs', 'MongoDB'],
  },
  {
    title: 'GripAid',
    subtitle: 'Roadside Assistance Website',
    description:
      'Professional website for a mobile roadside assistance company. Clean, modern design focused on trust and urgency with clear service information and easy contact options.',
    stats: ['Professional Design', 'Trust-Focused', 'Quick Contact'],
    techStack: ['React', 'Tailwind CSS', 'Responsive Design'],
    images: ['/images/Roadside-project.png'],
    liveUrl: 'https://grip-aid.vercel.app/',
    codeUrl: 'https://github.com/sohaibiqbal3429/Grip-Aid',
    sourceNotice: '',
    architecture: ['Marketing site', 'Service flows', 'Contact', 'Responsive UI'],
  },
  {
    title: 'Chatters Health Solutions',
    subtitle: 'Medicare Assistance Platform',
    description:
      'Medicare assistance platform with lead generation system integrated with Jornaya API for original LeadIDs. Includes a clean website and mobile-friendly contact form for connecting users with licensed agents.',
    stats: ['Jornaya Integration', 'Lead Generation', 'Mobile-Friendly'],
    techStack: ['React', 'Node.js', 'Jornaya API', 'Responsive Design'],
    images: ['/images/Jornaya.png'],
    liveUrl: 'https://www.chattershealthsolutions.com/',
    codeUrl: '',
    sourceNotice: 'The source code is a private company asset and is not publicly available.',
    architecture: ['Lead form', 'Jornaya API', 'Node services', 'Agent handoff'],
  },
  {
    title: 'Lend-Home / LENDLY',
    subtitle: 'Mortgage Calculator Platform',
    description:
      'Full-stack mortgage platform with interactive calculator, residential and commercial finance options. Features live calculation results including loan amount, monthly payment, total interest, and more.',
    stats: ['Interactive Calculator', 'Live Results', 'Dual Finance Options'],
    techStack: ['React', 'Node.js', 'Express', 'MongoDB'],
    images: ['/images/Mogage-project.png'],
    liveUrl: 'https://lend-home-zpe7.vercel.app/',
    codeUrl: 'https://github.com/sohaibiqbal3429/LEND-HOME',
    sourceNotice: '',
    architecture: ['Calculator UI', 'Express API', 'Finance rules', 'MongoDB'],
  },
];

export default function Projects() {
  const [selected, setSelected] = useState<number | null>(null);
  const project = selected !== null ? projects[selected] : null;

  return (
    <section id="projects" className="section-pad relative bg-[#14110e]">
      <div className="shell">
        <p className="kicker mb-5">Projects</p>
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="display-title max-w-2xl text-5xl md:text-6xl">Case studies with a point of view.</h2>
          <p className="max-w-sm text-muted">Open a project to see the product, the stack, and the system behind it.</p>
        </div>

        <div className="space-y-6">
          {projects.map((item, index) => (
            <motion.button
              key={item.title}
              type="button"
              onClick={() => setSelected(index)}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
              className="group grid w-full overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#100e0c] text-left transition-colors hover:border-amber/35 md:grid-cols-[1.1fr_0.9fr]"
            >
              <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[280px]">
                <Image
                  src={item.images[0]}
                  alt={`${item.title} screenshot`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 55vw"
                />
              </div>
              <div className="flex flex-col justify-center p-6 md:p-8">
                <p className="text-xs tracking-[0.22em] text-amber uppercase">0{index + 1}</p>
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
          ))}
        </div>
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
                  <Image
                    src={project.images[0]}
                    alt={`${project.title} detail`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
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
                      {index < project.architecture.length - 1 && (
                        <span className="absolute top-1/2 -right-2 hidden h-px w-4 bg-amber/50 md:block" />
                      )}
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
