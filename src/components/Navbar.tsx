'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useActiveSection } from '@/hooks/useAnimation';
import Magnetic from '@/components/ui/Magnetic';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection(navLinks.map((link) => link.href.slice(1)));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isOpen ? 'border-b border-white/10 bg-[#100e0c]' : 'bg-transparent'
      }`}
    >
      <div className="shell flex h-16 items-center justify-between md:h-20">
        <Link href="#home" aria-label="Muhammad Sohaib Iqbal home" className="flex items-center gap-3">
          <Image src="/images/ms-logo.svg" alt="MS" width={128} height={80} priority className="h-8 w-auto" />
          <span className="hidden text-sm tracking-[0.18em] text-muted uppercase sm:inline">Sohaib Iqbal</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => {
            const active = activeSection === link.href.slice(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative text-sm transition-colors ${active ? 'text-foreground' : 'text-muted hover:text-foreground'}`}
              >
                {link.name}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-amber transition-all duration-300 ${
                    active ? 'w-full opacity-100' : 'w-0 opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </div>

        <div className="hidden md:block">
          <Magnetic>
            <a href="#contact" className="amber-btn text-sm">
              Let&apos;s talk
            </a>
          </Magnetic>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="text-foreground md:hidden"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#100e0c] md:hidden"
          >
            <div className="shell flex min-h-[calc(100vh-4rem)] flex-col gap-4 py-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-lg ${activeSection === link.href.slice(1) ? 'text-amber' : 'text-foreground'}`}
                >
                  {link.name}
                </a>
              ))}
              <a href="#contact" onClick={() => setIsOpen(false)} className="amber-btn mt-2 w-fit text-sm">
                Let&apos;s talk
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
