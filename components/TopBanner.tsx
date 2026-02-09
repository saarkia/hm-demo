'use client';

export default function TopBanner() {
  return (
    <div className="w-full bg-white px-4 py-3 border-b border-[var(--hm-border)]">
      <div className="flex items-center justify-between">
        <span className="text-[var(--hm-red)] text-xs font-normal tracking-[0.1em] uppercase">
          64 POINTS TO YOUR NEXT REWARD
        </span>
        <button 
          className="text-[var(--hm-red)] text-xl font-light leading-none"
          aria-label="View rewards"
        >
          +
        </button>
      </div>
    </div>
  );
}

