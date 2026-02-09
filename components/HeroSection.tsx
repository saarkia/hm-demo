'use client';

import Image from 'next/image';
import { logCustomEvent } from '@/lib/braze';

interface HeroSectionProps {
  imageSrc: string;
  category?: string;
  price?: string;
}

export default function HeroSection({ 
  imageSrc, 
  category = 'WOMEN',
  price = '£27.99'
}: HeroSectionProps) {
  
  const handleHeroClick = () => {
    logCustomEvent('hm_demo_home_hero_click');
  };

  return (
    <div 
      className="relative w-full cursor-pointer"
      onClick={handleHeroClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleHeroClick();
        }
      }}
    >
      {/* Category label */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5">
        <span className="text-black text-sm font-normal tracking-[0.1em] uppercase">
          {category}
        </span>
        <span className="text-[var(--hm-blue)] text-lg leading-none">+</span>
      </div>
      
      {/* Hero Image */}
      <div className="relative w-full aspect-[3/4]">
        <Image
          src={imageSrc}
          alt="Featured collection"
          fill
          className="object-cover"
          priority
          sizes="(max-width: 430px) 100vw, 430px"
        />
        
        {/* Price pill overlay */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-sm px-3 py-1.5 flex items-center gap-2 shadow-sm">
          <div className="w-4 h-4 border border-black flex items-center justify-center">
            <div className="w-2 h-2 bg-black" />
          </div>
          <span className="text-sm font-normal tracking-wide">{price}</span>
        </div>
      </div>
    </div>
  );
}

