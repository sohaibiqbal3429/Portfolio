import Reveal from '@/components/ui/Reveal';
import { education, experience, site } from '@/data/site';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="shell">
        <Reveal>
          <p className="kicker mb-4">About</p>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <h2 className="display text-[clamp(2.4rem,5vw,4.2rem)]">
              Systems first.
              <span className="mt-2 block italic">Clarity always.</span>
            </h2>
            <div className="space-y-5 text-lg leading-8 text-ink-soft">
              <p>
                I am a full-stack developer based in {site.location.replace(', Pakistan', '')}. For about two
                years I have built web and mobile products with React, Next.js, Node.js, MongoDB, and AWS.
              </p>
              <p>
                I care about the part after the first demo: data models that stay coherent, APIs that fail
                clearly, and interfaces that explain themselves. The work should still make sense six months later.
              </p>
              <p>
                I write and review with intent. Cursor is a drafting partner in that process. The brief, the
                judgment, and the decision to ship stay with me.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-12 border-t border-line pt-12 lg:grid-cols-2">
          <Reveal>
            <p className="kicker mb-6">Experience</p>
            <ol className="space-y-8">
              {experience.map((item) => (
                <li key={`${item.company}-${item.period}`} className="grid gap-2 md:grid-cols-[12.5rem_1fr]">
                  <p className="font-mono text-xs tracking-[0.08em] text-muted">{item.period}</p>
                  <div>
                    <h3 className="text-xl">{item.role}</h3>
                    <p className="mt-1 text-sm text-muted">
                      {item.company} · {item.location}
                    </p>
                    <p className="mt-3 text-ink-soft">{item.summary}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={80}>
            <p className="kicker mb-6">Education</p>
            <ol className="space-y-8">
              {education.map((item) => (
                <li key={item.title} className="grid gap-2 md:grid-cols-[12.5rem_1fr]">
                  <p className="font-mono text-xs tracking-[0.08em] text-muted">{item.period}</p>
                  <div>
                    <h3 className="text-xl">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted">{item.place}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
