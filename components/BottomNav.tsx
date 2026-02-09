'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

// SVG Icons matching H&M's outline style
const HomeIcon = ({ active }: { active: boolean }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2 : 1.5}>
    <path d="M3 9.5L12 3L21 9.5V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V9.5Z" />
    {active && <path d="M9 21V14H15V21" />}
  </svg>
);

const SearchIcon = ({ active }: { active: boolean }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2 : 1.5}>
    <circle cx="11" cy="11" r="7" />
    <path d="M21 21L16.5 16.5" />
    <path d="M8 11H14" strokeLinecap="round" />
  </svg>
);

const HeartIcon = ({ active }: { active: boolean }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth={active ? 2 : 1.5}>
    <path d="M12 21C12 21 3 13.5 3 8.5C3 5.5 5.5 3 8.5 3C10.24 3 11.91 3.81 12 5C12.09 3.81 13.76 3 15.5 3C18.5 3 21 5.5 21 8.5C21 13.5 12 21 12 21Z" />
  </svg>
);

const ProfileIcon = ({ active }: { active: boolean }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2 : 1.5}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20C4 16 7.5 14 12 14C16.5 14 20 16 20 20" strokeLinecap="round" />
  </svg>
);

const MailIcon = ({ active }: { active: boolean }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2 : 1.5}>
    <rect x="3" y="5" width="18" height="14" rx="1" />
    <path d="M3 5L12 13L21 5" />
  </svg>
);

const navItems = [
  { href: '/', icon: HomeIcon, label: 'Home' },
  { href: '/search', icon: SearchIcon, label: 'Search' },
  { href: '/favourites', icon: HeartIcon, label: 'Favourites' },
  { href: '/profile', icon: ProfileIcon, label: 'Profile' },
  { href: '/inbox', icon: MailIcon, label: 'Inbox' },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-[400px] px-4">
      <div className="bg-white rounded-full border border-[var(--hm-border)] shadow-lg px-4 py-3 flex justify-between items-center">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center transition-colors ${
                isActive ? 'text-black' : 'text-[var(--hm-gray)]'
              } hover:text-black`}
              aria-label={item.label}
            >
              <Icon active={isActive} />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

