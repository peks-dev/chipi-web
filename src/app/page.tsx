import GallerySection from "@/components/landing/gallery/Index";
import WelcomeSection from "@/components/landing/welcome/Index";
import PrivateTourSection from "@/components/landing/journaling/Index";
import CustomSection from "@/components/landing/custom/Index";
import SharedSection from "@/components/landing/shared/Index";
import TransportSection from "@/components/landing/transport/Index";
import AboutSection from "@/components/landing/about/Index";

export default function Home() {
   return (
      <div className="w-full space-y-24">
         <div>
            <WelcomeSection />
            <PrivateTourSection />
            <CustomSection />
            <GallerySection />
            <SharedSection />
            <TransportSection />
            <AboutSection />
         </div>
      </div>
   );
}
