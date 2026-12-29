import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  return (
    <main className="shell flex min-h-[70vh] flex-col justify-center py-20">
      <p className="kicker mb-4">404</p>
      <h1 className="display text-[clamp(2.6rem,6vw,4.8rem)]">This page is not in the archive.</h1>
      <p className="lede mt-6">The case study or route you asked for does not exist.</p>
      <Link href="/" className="btn mt-8 w-fit">
        Return home
      </Link>
    </main>
  );
}
