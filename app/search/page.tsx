'use client';

import Image from 'next/image';
import { useState } from 'react';

const featuredCategories = [
  { name: 'NEW IN', weight: 'font-medium' },
  { name: 'EDITS', weight: 'font-medium' },
  { name: 'STUDIO', weight: 'font-medium' },
];

const categories = [
  'CLOTHING',
  'ACCESSORIES',
  'SHOES',
  'BEAUTY',
  'SPORT',
  'PRE-LOVED',
];

const trendingImages = [
  'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=300&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&q=80',
];

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="bg-white min-h-screen">
      {/* Search header */}
      <header className="px-4 py-3 flex items-center gap-3 border-b border-[var(--hm-border)]">
        <button 
          className="text-black"
          aria-label="Go back"
        >
          ←
        </button>
        <div className="flex-1 flex items-center gap-2 bg-[var(--hm-light-gray)] rounded-none px-3 py-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[var(--hm-gray)]">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21L16.5 16.5" />
          </svg>
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent flex-1 text-sm outline-none placeholder:text-[var(--hm-gray)]"
          />
        </div>
        <button className="text-[var(--hm-gray)]" aria-label="Camera search">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </button>
        <button className="text-[var(--hm-gray)]" aria-label="Scan barcode">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 7V5a2 2 0 012-2h2M17 3h2a2 2 0 012 2v2M21 17v2a2 2 0 01-2 2h-2M7 21H5a2 2 0 01-2-2v-2" />
          </svg>
        </button>
      </header>

      {/* Featured categories */}
      <nav className="px-4 py-4">
        <ul className="space-y-4">
          {featuredCategories.map((cat) => (
            <li key={cat.name}>
              <button className={`text-lg tracking-[0.05em] ${cat.weight} hover:underline`}>
                {cat.name}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Divider */}
      <div className="h-px bg-[var(--hm-border)] mx-4" />

      {/* Regular categories */}
      <nav className="px-4 py-4">
        <ul className="space-y-3">
          {categories.map((cat) => (
            <li key={cat}>
              <button className="text-sm tracking-[0.08em] text-[var(--hm-gray)] hover:text-black hover:underline">
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Trending images */}
      <div className="mt-4">
        <div className="grid grid-cols-3 gap-0.5">
          {trendingImages.map((src, idx) => (
            <div key={idx} className="relative aspect-[3/4]">
              <Image
                src={src}
                alt={`Trending style ${idx + 1}`}
                fill
                className="object-cover grayscale"
                sizes="(max-width: 430px) 33vw, 143px"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

