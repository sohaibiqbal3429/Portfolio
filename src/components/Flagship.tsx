'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import FlagshipChart from '@/components/motion/FlagshipChart';
import Magnetic from '@/components/ui/Magnetic';
import TiltCard from '@/components/motion/TiltCard';
import { flagshipProject } from '@/data/projects';
import { signalSchoolBeats } from '@/lib/motion/sequences';

export default function Flagship() {
  return (
    <section id="flagship" className="section-pad relative overflow-hidden bg-[#0d1118]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(94,234,212,0.12),transparent_32%),radial-gradient(circle_at_10%_80%,rgba(224,161,90,0.1),transparent_28%)]" />
      <div className="shell relative">
        <p className="kicker mb-5">Flagship project</p>
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="display-title max-w-3xl text-5xl md:text-7xl">Signal School</h2>
            <p className="mt-4 max-w-2xl text-lg text-muted">
              Stategy, live at{' '}
              <a className="text-amber underline-offset-4 hover:underline" href={flagshipProject.liveUrl} target="_blank" rel="noopener noreferrer">
                stategy-iota.vercel.app
              </a>
              . A beginner platform that teaches process before capital.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Magnetic>
              <a href={flagshipProject.liveUrl} target="_blank" rel="noopener noreferrer" className="amber-btn">
                <ExternalLink size={16} /> Open live site
              </a>
            </Magnetic>
            <Magnetic>
              <a href={flagshipProject.codeUrl} target="_blank" rel="noopener noreferrer" className="ghost-btn">
                <Github size={16} /> sohaibiqbal3429/stategy
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <TiltCard className="overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#0b0f19] p-3">
            <FlagshipChart />
          </TiltCard>

          <div className="panel rounded-[1.8rem] p-6 md:p-8">
            <p className="text-sm leading-7 text-muted">{flagshipProject.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {flagshipProject.stats.map((stat) => (
                <span key={stat} className="rounded-full border border-amber/25 px-3 py-1 text-xs text-amber">
                  {stat}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {flagshipProject.techStack.map((tech) => (
                <span key={tech} className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted">
                  {tech}
                </span>
              ))}
            </div>
            <p className="mt-6 text-xs tracking-[0.18em] text-muted uppercase">Repository</p>
            <a
              href={flagshipProject.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block break-all text-sm text-foreground hover:text-amber"
            >
              github.com/sohaibiqbal3429/stategy
            </a>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {signalSchoolBeats.map((beat, index) => (
            <motion.article
              key={beat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="rounded-[1.4rem] border border-white/10 bg-white/5 p-5"
            >
              <p className="text-xs tracking-[0.2em] text-amber uppercase">0{index + 1}</p>
              <h3 className="mt-3 text-2xl">{beat.label}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{beat.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
