'use client';

interface SectionDividerProps {
  title: string;
}

export default function SectionDivider({ title }: SectionDividerProps) {
  return (
    <div className="w-full px-4 py-4 flex items-center justify-between bg-white">
      <span className="text-black text-sm font-normal tracking-[0.1em] uppercase">
        {title}
      </span>
      <span className="text-black text-xl">→</span>
    </div>
  );
}

