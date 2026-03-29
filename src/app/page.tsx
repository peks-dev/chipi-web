import Hero from "@/components/landing/Hero";
import GallerySection from "@/components/landing/gallery/Index";
import WelcomeSection from "@/components/landing/welcome/Index";
import PrivateTourSection from "@/components/landing/journaling/Index";

export default function Home() {
   return (
      <div className="w-full space-y-24">
         <div>
            <WelcomeSection />
            <PrivateTourSection />
            <GallerySection />
            {/* Test: Supabase Data */}
            <Hero />
         </div>
      </div>
   );
}
