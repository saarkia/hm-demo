'use client';

interface InboxCardProps {
  title: string;
  body: string;
  code?: string;
  validUntil?: string;
  imageUrl?: string;
  accentValue?: string;
}

export default function InboxCard({ 
  title, 
  body, 
  code, 
  validUntil,
  imageUrl,
  accentValue
}: InboxCardProps) {
  return (
    <article className="bg-white border border-[var(--hm-border)] overflow-hidden" role="listitem">
      {/* Card content with optional image */}
      <div className="flex">
        {/* Image section */}
        {imageUrl && (
          <div 
            className="w-1/3 min-h-[140px] bg-cover bg-center"
            style={{ backgroundImage: `url(${imageUrl})` }}
          />
        )}
        
        {/* Content section */}
        <div className={`${imageUrl ? 'w-2/3' : 'w-full'} p-4 flex flex-col justify-center`}>
          {/* Accent value (like £3) */}
          {accentValue && (
            <div className="text-3xl font-light text-black mb-2">
              {accentValue}
            </div>
          )}
          
          {/* Title */}
          <h3 className="text-sm font-normal tracking-[0.05em] uppercase text-black mb-1">
            {title}
          </h3>
          
          {/* Body */}
          <p className="text-sm text-[var(--hm-gray)] font-light mb-2">
            {body}
          </p>
          
          {/* Code pill */}
          {code && (
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="text-xs text-[var(--hm-gray)]">Use code:</span>
              <span className="bg-[var(--hm-light-gray)] px-3 py-1 text-xs font-medium tracking-wider">
                {code}
              </span>
            </div>
          )}
          
          {/* Valid until */}
          {validUntil && (
            <p className="text-xs text-[var(--hm-gray)] uppercase tracking-wide">
              Valid until: {validUntil}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

