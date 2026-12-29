import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import { projects } from '@/data/projects';

export default function Work() {
  const featured = projects.find((project) => project.featured) ?? projects[0];
  const rest = projects.filter((project) => project.slug !== featured.slug);
  const cover = featured.images[0];

  return (
    <section id="work" className="section">
      <div className="shell">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="kicker mb-4">Selected work</p>
              <h2 className="display max-w-2xl text-[clamp(2.4rem,5vw,4.4rem)]">
                Signal School, then five more.
              </h2>
            </div>
            <p className="max-w-sm text-muted">
              Each study follows the same sequence: the problem, the approach, and the outcome.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <article className="border-y border-line py-8 md:py-10">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
              <p className="kicker">
                {featured.index} · Flagship
              </p>
              <p className="text-sm text-muted">
                {featured.category}
                {featured.year ? ` · ${featured.year}` : ''}
              </p>
            </div>
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div>
                <h3 className="display text-[clamp(2.6rem,5vw,4.6rem)]">{featured.title}</h3>
                <p className="mt-5 max-w-md text-lg text-ink-soft">{featured.summary}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href={`/work/${featured.slug}`} className="btn">
                    Read the case study
                  </Link>
                  {featured.liveUrl && (
                    <a href={featured.liveUrl} className="btn-ghost" target="_blank" rel="noopener noreferrer">
                      Open live product
                    </a>
                  )}
                </div>
              </div>
              <Link href={`/work/${featured.slug}`} className="media block" aria-label={`Open ${featured.title} case study`}>
                <Image
                  src={cover.src}
                  alt={cover.alt}
                  width={1440}
                  height={960}
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  loading="eager"
                />
              </Link>
            </div>
          </article>
        </Reveal>

        <div className="mt-4">
          {rest.map((project, index) => (
            <Reveal key={project.slug} delay={index * 40}>
              <Link
                href={`/work/${project.slug}`}
                className="group grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 gap-y-4 border-b border-line py-7 md:grid-cols-[4.5rem_minmax(0,1fr)_12.5rem] md:items-center md:gap-5"
              >
                <span className="font-mono text-xs tracking-[0.16em] text-muted">{project.index}</span>
                <span>
                  <span className="display block text-3xl md:text-4xl">{project.title}</span>
                  <span className="mt-2 block max-w-xl text-sm text-muted md:text-base">{project.summary}</span>
                  <span className="mt-3 block text-sm text-ink-soft group-hover:text-ink">Read study</span>
                </span>
                <span className="media thumb col-span-2 md:col-span-1">
                  <Image
                    src={project.images[0].src}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 200px"
                    className="object-cover object-top"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
