import Image from 'next/image';

const favouriteItems = [
  {
    id: 1,
    name: 'JACKET',
    price: '£89.99',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80',
  },
  {
    id: 2,
    name: 'WOOL COAT',
    price: '£149.99',
    image: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=400&q=80',
  },
  {
    id: 3,
    name: 'OVERSIZED BLAZER',
    price: '£64.99',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&q=80',
  },
  {
    id: 4,
    name: 'DENIM JACKET',
    price: '£54.99',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80',
  },
];

export default function FavouritesPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <header className="px-4 py-6">
        <h1 className="text-2xl font-medium tracking-[0.02em] uppercase">
          Favourites
        </h1>
        <p className="text-sm text-[var(--hm-gray)] mt-2 uppercase tracking-wide">
          {favouriteItems.length} Items
        </p>
      </header>

      {/* Product grid */}
      <div className="px-4 pb-8">
        <div className="grid grid-cols-2 gap-4">
          {favouriteItems.map((item) => (
            <article key={item.id} className="group">
              {/* Image container */}
              <div className="relative aspect-[3/4] bg-[var(--hm-light-gray)] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 430px) 50vw, 200px"
                />
                {/* Heart icon */}
                <button 
                  className="absolute top-2 right-2 text-[var(--hm-red)]"
                  aria-label={`Remove ${item.name} from favourites`}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 21C12 21 3 13.5 3 8.5C3 5.5 5.5 3 8.5 3C10.24 3 11.91 3.81 12 5C12.09 3.81 13.76 3 15.5 3C18.5 3 21 5.5 21 8.5C21 13.5 12 21 12 21Z" />
                  </svg>
                </button>
              </div>
              
              {/* Product info */}
              <div className="mt-2">
                <h3 className="text-xs tracking-[0.05em] uppercase">{item.name}</h3>
                
                {/* Add button */}
                <button className="w-full mt-2 py-2.5 border border-black text-xs tracking-[0.1em] uppercase hover:bg-black hover:text-white transition-colors">
                  Add
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

