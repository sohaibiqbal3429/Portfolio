import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Reveal from '@/components/ui/Reveal';
import { getAdjacentProjects, getProject, projects } from '@/data/projects';

type WorkPageProps = PageProps<'/work/[slug]'>;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: 'Page not found' };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} · Case study`,
      description: project.summary,
    },
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { previous, next } = getAdjacentProjects(project.slug);
  const cover = project.images[0];

  return (
    <main>
      <article>
        <header className="border-b border-line">
          <div className="shell py-14 md:py-16">
            <Link href="/#work" className="text-link inline-flex min-h-11 items-center text-sm text-muted">
              Back to work
            </Link>
            <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <p className="kicker mb-5">
                  {project.index} · {project.category}
                </p>
                <h1 className="display text-[clamp(3rem,8vw,6.2rem)]">{project.title}</h1>
                <p className="lede mt-6">{project.lede}</p>
              </div>
              <dl className="grid gap-5 border-t border-line pt-6 text-sm lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <div>
                  <dt className="kicker">Role</dt>
                  <dd className="mt-2 text-ink-soft">{project.role}</dd>
                </div>
                {project.year && (
                  <div>
                    <dt className="kicker">Year</dt>
                    <dd className="mt-2 text-ink-soft">{project.year}</dd>
                  </div>
                )}
                <div>
                  <dt className="kicker">Stack</dt>
                  <dd className="mt-2 text-ink-soft">{project.stack.join(' · ')}</dd>
                </div>
              </dl>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a href={project.liveUrl} className="btn" target="_blank" rel="noopener noreferrer">
                  Open live product
                </a>
              )}
              {project.codeUrl && (
                <a href={project.codeUrl} className="btn-ghost" target="_blank" rel="noopener noreferrer">
                  View source
                </a>
              )}
            </div>
            {project.sourceNotice && <p className="mt-4 text-sm text-muted">{project.sourceNotice}</p>}
            <nav className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="Case study sections">
              <a href="#problem" className="text-link inline-flex min-h-11 items-center text-muted">
                Problem
              </a>
              <a href="#approach" className="text-link inline-flex min-h-11 items-center text-muted">
                Approach
              </a>
              <a href="#outcome" className="text-link inline-flex min-h-11 items-center text-muted">
                Outcome
              </a>
              <a href="#surfaces" className="text-link inline-flex min-h-11 items-center text-muted">
                Surfaces
              </a>
            </nav>
          </div>
        </header>

        <div className="shell py-10 md:py-14">
          <figure>
            <div className="media">
              <Image
                src={cover.src}
                alt={cover.alt}
                width={1440}
                height={960}
                sizes="100vw"
                preload
              />
            </div>
            <figcaption className="mt-3 text-sm text-muted">{cover.caption}</figcaption>
          </figure>
        </div>

        <section className="border-t border-line">
          <div className="shell space-y-16 py-16 md:py-20">
            {[
              { title: 'Problem', body: project.problem },
              { title: 'Approach', body: project.approach },
              { title: 'Outcome', body: project.outcome },
            ].map((block, index) => (
              <Reveal key={block.title} delay={index * 40}>
                <div
                  id={block.title.toLowerCase()}
                  className="grid gap-6 border-t border-line pt-10 md:grid-cols-[10rem_minmax(0,40rem)]"
                >
                  <div>
                    <p className="font-mono text-xs tracking-[0.16em] text-muted">0{index + 1}</p>
                    <h2 className="display mt-3 text-4xl">{block.title}</h2>
                  </div>
                  <div className="space-y-4 text-lg leading-8 text-ink-soft">
                    {block.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="surfaces" className="border-t border-line">
          <div className="shell py-16 md:py-20">
            <p className="kicker mb-4">Product surfaces</p>
            <h2 className="display mb-10 text-[clamp(2.2rem,4vw,3.6rem)]">How the work looks in use.</h2>
            <div className="space-y-12">
              {project.images.slice(1).map((image) => (
                <figure key={image.src}>
                  <div className="media">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={1440}
                      height={960}
                      sizes="100vw"
                    />
                  </div>
                  <figcaption className="mt-3 max-w-2xl text-sm text-muted">{image.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <nav className="border-t border-line" aria-label="Adjacent case studies">
          <div className="shell grid gap-8 py-12 md:grid-cols-2">
            {previous ? (
              <Link href={`/work/${previous.slug}`} className="group">
                <p className="kicker">Previous</p>
                <p className="display mt-3 text-3xl group-hover:italic">{previous.title}</p>
              </Link>
            ) : (
              <Link href="/#work" className="group">
                <p className="kicker">Index</p>
                <p className="display mt-3 text-3xl group-hover:italic">Selected work</p>
              </Link>
            )}
            {next ? (
              <Link href={`/work/${next.slug}`} className="group md:text-right">
                <p className="kicker md:justify-end">Next</p>
                <p className="display mt-3 text-3xl group-hover:italic">{next.title}</p>
              </Link>
            ) : (
              <Link href="/#work" className="group md:text-right">
                <p className="kicker md:justify-end">Index</p>
                <p className="display mt-3 text-3xl group-hover:italic">Selected work</p>
              </Link>
            )}
          </div>
        </nav>
      </article>
    </main>
  );
}
