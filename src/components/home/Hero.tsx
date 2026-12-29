import Link from 'next/link';
import { site } from '@/data/site';

export default function Hero() {
  return (
    <section id="home">
      <div className="shell grid min-h-[calc(100svh-4.5rem)] items-end gap-12 py-16 md:grid-cols-[1.4fr_0.6fr] md:py-20">
        <div>
          <p className="kicker mb-3">{site.role}</p>
          <p className="mb-8 text-sm text-muted">Islamabad / Rawalpindi</p>
          <h1 className="display max-w-4xl text-[clamp(3.4rem,9vw,7.2rem)]">
            Muhammad
            <span className="block italic">Sohaib Iqbal</span>
          </h1>
          <p className="lede mt-8">
            I design and ship web and mobile products with clear architecture, careful interfaces, and
            systems a team can still read later.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/#work" className="btn">
              View selected work
            </Link>
            <Link href="/work/signal-school" className="btn-ghost">
              Open Signal School
            </Link>
          </div>
        </div>

        <dl className="grid gap-6 border-t border-line pt-6 text-sm md:border-t-0 md:border-l md:pt-0 md:pl-8">
          <div>
            <dt className="kicker">Currently</dt>
            <dd className="mt-2 text-ink-soft">Full Stack Developer at Chatter Labs</dd>
          </div>
          <div>
            <dt className="kicker">Focus</dt>
            <dd className="mt-2 text-ink-soft">Product interfaces, APIs, and maintainable systems</dd>
          </div>
          <div>
            <dt className="kicker">Flagship</dt>
            <dd className="mt-2">
              <Link href="/work/signal-school" className="text-link inline-flex min-h-11 items-center">
                Signal School
              </Link>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
