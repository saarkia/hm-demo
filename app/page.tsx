import TopBanner from "@/components/TopBanner";
import HeroSection from "@/components/HeroSection";
import SectionDivider from "@/components/SectionDivider";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* Top loyalty banner */}
      <TopBanner />
      
      {/* Main hero section - tappable, fires Braze event */}
      <HeroSection 
        imageSrc="https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=800&q=80"
        category="WOMEN"
        price="£27.99"
      />
      
      {/* Section divider */}
      <SectionDivider title="PASTEL ROMANCE" />
      
      {/* Second image block */}
      <div className="relative w-full aspect-[3/4]">
        <Image
          src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80"
          alt="Pastel Romance collection"
          fill
          className="object-cover"
          sizes="(max-width: 430px) 100vw, 430px"
        />
      </div>
      
      {/* Additional content to show scrollability */}
      <SectionDivider title="NEW ARRIVALS" />
      
      <div className="relative w-full aspect-[3/4]">
        <Image
          src="https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&q=80"
          alt="New arrivals"
          fill
          className="object-cover"
          sizes="(max-width: 430px) 100vw, 430px"
        />
      </div>
    </div>
  );
}
