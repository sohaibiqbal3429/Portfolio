import Reveal from '@/components/ui/Reveal';
import { capabilities } from '@/data/site';

export default function Capabilities() {
  return (
    <section id="capabilities" className="section">
      <div className="shell">
        <Reveal>
          <p className="kicker mb-4">Capabilities</p>
          <h2 className="display mb-12 max-w-2xl text-[clamp(2.3rem,4.6vw,3.8rem)]">
            The tools stay quiet. The structure does the work.
          </h2>
        </Reveal>
        <div className="grid gap-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((group, index) => (
            <Reveal key={group.title} delay={index * 50}>
              <h3 className="text-lg">{group.title}</h3>
              <ul className="mt-4 space-y-2 text-muted">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
