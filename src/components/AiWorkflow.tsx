'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import AiFlowCanvas from '@/components/motion/AiFlowCanvas';
import TerminalReplay from '@/components/motion/TerminalReplay';
import CodeStream from '@/components/motion/CodeStream';
import { aiWorkflowBeats } from '@/lib/motion/sequences';

export default function AiWorkflow() {
  const [active, setActive] = useState(0);
  const beat = aiWorkflowBeats[active];

  return (
    <section id="ai" className="section-pad relative overflow-hidden">
      <div className="shell">
        <p className="kicker mb-5">AI collaboration</p>
        <div className="mb-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <h2 className="display-title max-w-3xl text-5xl md:text-6xl">
            Trained to take work from AI.
            <span className="block text-amber">Then own the result.</span>
          </h2>
          <p className="max-w-xl text-lg leading-8 text-muted">
            Sohaib uses Cursor and agents as drafting partners. He takes the brief, splits the work, directs the model,
            challenges the output, verifies the product, and ships as the engineer. Signal School itself was built this
            way: curriculum, risk tools, and auth, reviewed until the product matched the brief.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[280px] overflow-hidden rounded-[1.8rem] border border-line bg-surface">
            <AiFlowCanvas />
            <div className="relative z-10 flex h-full flex-col justify-end p-6">
              <p className="text-xs tracking-[0.2em] text-amber uppercase">Live direction loop</p>
              <p className="mt-2 text-2xl">{beat.label}</p>
              <p className="mt-3 text-xs tracking-[0.16em] text-muted uppercase">brief → plan → draft → review → ship</p>
            </div>
          </div>

          <div className="space-y-3">
            {aiWorkflowBeats.map((item, index) => {
              const selected = index === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                  className={`w-full rounded-2xl border px-5 py-4 text-left transition-all ${
                    selected ? 'border-amber/50 bg-amber/10' : 'border-line hover:border-foreground/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-lg">{item.label}</span>
                    <span className="text-xs tracking-[0.2em] text-muted uppercase">0{index + 1}</span>
                  </div>
                  {selected && <p className="mt-3 text-sm leading-7 text-muted">{item.detail}</p>}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 grid gap-6 lg:grid-cols-2"
        >
          <div className="min-w-0">
            <CodeStream />
          </div>
          <div className="space-y-6">
            <TerminalReplay />
            <div className="panel rounded-[1.4rem] p-6">
              <p className="text-xs tracking-[0.2em] text-amber uppercase">What this training looks like</p>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-muted">
                <li>Prompts carry files, constraints, and acceptance checks, never a one-line wish.</li>
                <li>Generated code is treated as a draft until architecture, security, and UX are reviewed.</li>
                <li>Browser verification, edge states, and product judgment stay with Sohaib.</li>
                <li>Speed comes from AI. Accountability stays with the person shipping the work.</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
