'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export default function ScrollReset() {
  const pathname = usePathname();

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      target?.scrollIntoView();
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
