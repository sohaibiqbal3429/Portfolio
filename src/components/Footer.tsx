import Image from 'next/image';
import Link from 'next/link';

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Signal School', href: '#flagship' },
  { name: 'AI workflow', href: '#ai' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#100e0c]">
      <div className="shell grid gap-10 py-12 md:grid-cols-3">
        <div>
          <Link href="#home" aria-label="Muhammad Sohaib Iqbal home" className="inline-flex items-center gap-3">
            <Image src="/images/ms-logo.svg" alt="MS" width={128} height={80} className="h-8 w-auto" />
            <span className="text-sm tracking-[0.18em] text-muted uppercase">Sohaib Iqbal</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-7 text-muted">
            Full Stack Developer building scalable systems that feel simple.
          </p>
        </div>
        <div>
          <p className="mb-4 text-sm tracking-[0.18em] text-muted uppercase">Navigate</p>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="text-sm text-muted hover:text-foreground">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-4 text-sm tracking-[0.18em] text-muted uppercase">Contact</p>
          <p className="text-sm text-muted">Islamabad / Rawalpindi, Pakistan</p>
          <a href="mailto:sohaibiqbal3429@gmail.com" className="mt-2 block text-sm text-muted hover:text-foreground">
            sohaibiqbal3429@gmail.com
          </a>
          <a href="tel:+923345451159" className="mt-2 block text-sm text-muted hover:text-foreground">
            +92 33 455 1159
          </a>
        </div>
      </div>
      <div className="shell flex flex-col gap-2 border-t border-white/10 py-6 text-sm text-muted md:flex-row md:justify-between">
        <p>© {currentYear} Muhammad Sohaib Iqbal. All rights reserved.</p>
        <p>Flagship: Signal School · stategy-iota.vercel.app</p>
      </div>
    </footer>
  );
}
