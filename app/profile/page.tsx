import Image from 'next/image';

const menuItems = [
  'ORDERS',
  'H&M MEMBERSHIP',
  'ACCOUNT SETTINGS',
];

const offers = [
  {
    id: 1,
    title: '25% OFF A BEAUTY BAG OR TOOL',
    validUntil: '2026-03-01',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80',
  },
  {
    id: 2,
    title: '£3 OFF YOUR TOTAL PURCHASE',
    subtitle: 'BONUS...',
    validUntil: '2026-04-07',
    accentValue: '£3',
  },
];

export default function ProfilePage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Red banner */}
      <div className="bg-white px-4 py-3 border-b border-[var(--hm-border)]">
        <div className="flex items-center justify-between">
          <span className="text-[var(--hm-red)] text-xs font-normal tracking-[0.08em] uppercase">
            FREE NEXT DAY DELIVERY BY 9PM TODAY*
          </span>
          <button className="text-[var(--hm-red)] text-xl font-light leading-none">
            +
          </button>
        </div>
      </div>

      {/* Welcome section */}
      <section className="px-4 py-6">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <h1 className="text-lg font-normal">Welcome, Jordan</h1>
            <p className="text-sm text-black mt-1">
              64 points needed for<br />bonus reward
            </p>
            
            {/* Progress bar */}
            <div className="mt-3 h-1 bg-[var(--hm-light-gray)] rounded-full overflow-hidden">
              <div className="h-full w-4/5 bg-black rounded-full" />
            </div>
            
            <div className="mt-3">
              <p className="text-sm">Plus Member status achieved</p>
              <p className="text-sm mt-1">
                <span className="underline">POINTS</span>
                <span className="ml-2 font-medium">386</span>
              </p>
            </div>
          </div>
          
          {/* QR Code placeholder */}
          <div className="w-24 h-24 bg-[var(--hm-light-gray)] border border-[var(--hm-border)] flex items-center justify-center">
            <svg width="80" height="80" viewBox="0 0 100 100" className="text-black">
              <rect x="10" y="10" width="25" height="25" fill="currentColor" />
              <rect x="65" y="10" width="25" height="25" fill="currentColor" />
              <rect x="10" y="65" width="25" height="25" fill="currentColor" />
              <rect x="40" y="40" width="20" height="20" fill="currentColor" />
              <rect x="70" y="70" width="10" height="10" fill="currentColor" />
              <rect x="50" y="70" width="10" height="10" fill="currentColor" />
              <rect x="70" y="50" width="10" height="10" fill="currentColor" />
            </svg>
          </div>
        </div>
      </section>

      {/* Menu items */}
      <nav className="px-4 py-4 border-t border-[var(--hm-border)]">
        <ul className="space-y-5">
          {menuItems.map((item) => (
            <li key={item}>
              <button className="text-base tracking-[0.03em] font-normal uppercase hover:underline">
                {item}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Offers section */}
      <section className="mt-4">
        <div className="grid grid-cols-2 gap-0.5">
          {offers.map((offer) => (
            <article key={offer.id} className="bg-[var(--hm-light-gray)]">
              {offer.image ? (
                <div className="relative aspect-square">
                  <Image
                    src={offer.image}
                    alt={offer.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 430px) 50vw, 215px"
                  />
                </div>
              ) : (
                <div className="aspect-square flex items-center justify-center">
                  <span className="text-4xl font-light">{offer.accentValue}</span>
                </div>
              )}
              <div className="p-3">
                <h3 className="text-xs tracking-[0.03em] uppercase leading-tight">
                  {offer.title}
                </h3>
                <p className="text-xs text-[var(--hm-gray)] mt-1 uppercase tracking-wide">
                  Valid until: {offer.validUntil}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

