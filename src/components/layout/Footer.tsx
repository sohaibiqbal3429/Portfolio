import Link from 'next/link';
import { site } from '@/data/site';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col gap-8 py-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm">{site.name}</p>
          <p className="mt-2 max-w-sm text-sm text-muted">{site.role}</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <Link href="/#work" className="text-link inline-flex min-h-11 items-center text-ink-soft">
            Work
          </Link>
          <a href={`mailto:${site.email}`} className="text-link inline-flex min-h-11 items-center text-ink-soft">
            {site.email}
          </a>
          <a href={site.github} className="text-link inline-flex min-h-11 items-center text-ink-soft" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={site.linkedin} className="text-link inline-flex min-h-11 items-center text-ink-soft" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
      <div className="shell border-t border-line py-5 text-sm text-muted">
        <p>© {year} {site.name}</p>
      </div>
    </footer>
  );
}
