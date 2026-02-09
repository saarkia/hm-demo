'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[var(--hm-border)]">
      <div className="flex items-center justify-center py-3 px-4">
        <Link href="/" aria-label="H&M Home">
          <Image
            src="/hm-logo.png"
            alt="H&M"
            width={60}
            height={40}
            className="object-contain"
            priority
          />
        </Link>
      </div>
    </header>
  );
}

