import Reveal from '@/components/ui/Reveal';
import { practice } from '@/data/site';

export default function Practice() {
  return (
    <section id="practice" className="section">
      <div className="shell">
        <Reveal>
          <p className="kicker mb-4">Practice</p>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <h2 className="display text-[clamp(2.2rem,4.4vw,3.6rem)]">
              AI can draft.
              <span className="mt-2 block italic">The engineer still owns the result.</span>
            </h2>
            <p className="max-w-xl text-lg text-ink-soft">
              I use Cursor to move faster through structure, copy, and implementation. That speed is useful
              only when the brief is precise and the output is reviewed against the product, not the prompt.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 border-t border-line pt-8 md:grid-cols-3">
          {practice.map((item, index) => (
            <Reveal key={item.title} delay={index * 60}>
              <p className="font-mono text-xs tracking-[0.16em] text-muted">0{index + 1}</p>
              <h3 className="mt-3 text-xl">{item.title}</h3>
              <p className="mt-3 text-ink-soft">{item.detail}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
