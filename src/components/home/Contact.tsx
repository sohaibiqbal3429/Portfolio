import { site } from '@/data/site';
import ContactForm from '@/components/home/ContactForm';
import Reveal from '@/components/ui/Reveal';

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <p className="kicker mb-4">Contact</p>
          <h2 className="display text-[clamp(2.4rem,5vw,4.2rem)]">Start a conversation.</h2>
          <p className="mt-6 max-w-md text-lg text-ink-soft">
            Available for full-time work and selected collaborations. Tell me the product, the constraint, and
            the outcome you need.
          </p>
          <div className="mt-8 flex flex-col items-start text-ink-soft">
            <a href={`mailto:${site.email}`} className="text-link inline-flex min-h-11 items-center">
              {site.email}
            </a>
            <a href={site.phoneHref} className="text-link inline-flex min-h-11 items-center">
              {site.phone}
            </a>
            <p className="mt-2">{site.location}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 text-sm">
            <a href={site.cv} className="text-link inline-flex min-h-11 items-center" download>
              Download CV
            </a>
            <a href={site.github} className="text-link inline-flex min-h-11 items-center" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={site.linkedin} className="text-link inline-flex min-h-11 items-center" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
