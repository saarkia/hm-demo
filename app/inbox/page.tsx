import InboxCard from "@/components/InboxCard";

export default function InboxPage() {
  return (
    <section className="bg-white min-h-screen" aria-label="Messages">
      {/* Header */}
      <header className="px-4 py-6 border-b border-[var(--hm-border)]">
        <h1 className="text-2xl font-light tracking-[0.05em] uppercase">
          Messages
        </h1>
        <p className="text-sm text-[var(--hm-gray)] mt-1">
          3 notifications
        </p>
      </header>
      
      {/* Cards list */}
      <div className="p-4 space-y-4" role="list">
        {/* Discount card - most important */}
        <InboxCard 
          title="£3 OFF YOUR TOTAL PURCHASE"
          body="Use code BONUS3 at checkout"
          code="BONUS3"
          validUntil="2026-04-07"
          accentValue="£3"
          imageUrl="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&q=80"
        />
        
        {/* Seasonal release card */}
        <InboxCard 
          title="Pastel Romance just dropped"
          body="New season favourites are live now. Explore soft tones and romantic silhouettes."
          imageUrl="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=400&q=80"
        />
        
        {/* Loyalty update card */}
        <InboxCard 
          title="Plus Member status achieved"
          body="You're 64 points from your next reward. Keep shopping to unlock exclusive benefits."
          imageUrl="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&q=80"
        />
      </div>
    </section>
  );
}

