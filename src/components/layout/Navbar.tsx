'use client';

import { useEffect, useId, useState } from 'react';
import Link from 'next/link';
import { navLinks, site } from '@/data/site';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${
        scrolled || open ? 'border-line bg-paper/92 backdrop-blur-md' : 'border-transparent bg-paper'
      }`}
    >
      <div className="shell flex h-16 items-center justify-between md:h-[4.5rem]">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-sm tracking-[0.04em] text-ink"
          aria-label={`${site.name}, home`}
          onClick={() => setOpen(false)}
        >
          {site.shortName}
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-link text-sm text-ink-soft">
              {link.label}
            </Link>
          ))}
          <Link href="/#contact" className="btn text-sm">
            Get in touch
          </Link>
        </nav>

        <button
          type="button"
          className="min-h-11 min-w-11 md:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <div id={menuId} className="bg-paper md:hidden">
          <nav className="shell flex flex-col gap-5 py-6" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-2xl"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/#contact" className="btn w-fit" onClick={() => setOpen(false)}>
              Get in touch
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
