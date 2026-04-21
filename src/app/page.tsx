import GallerySection from "@/components/landing/gallery/Index";
import WelcomeSection from "@/components/landing/welcome/Index";
import PrivateTourSection from "@/components/landing/journaling/Index";
import CustomSection from "@/components/landing/custom/Index";
import SharedSection from "@/components/landing/shared/Index";
import TransportSection from "@/components/landing/transport/Index";
import AboutSection from "@/components/landing/about/Index";
import ScrollProgress from "@/components/ScrollProgress";
import type { Metadata } from "next";

export const revalidate = 3600; // ISR: revalidate home page every hour

export const metadata: Metadata = {
   title: "chipi-chipi",
   description: "Tours minimalistas en la península mexicana. Explora destinos únicos en la península de Yucatán.",
   openGraph: {
      title: "chipi-chipi",
      description: "Tours minimalistas en la península mexicana. Explora destinos únicos en la península de Yucatán.",
      images: [{ url: "/seo/home.webp", width: 1200, height: 630, alt: "chipi-chipi - Tours minimalistas en la península mexicana" }],
   },
   twitter: {
      card: "summary_large_image",
      title: "chipi-chipi",
      description: "Tours minimalistas en la península mexicana. Explora destinos únicos en la península de Yucatán.",
      images: ["/seo/home.webp"],
   },
};

export default function Home() {
   return (
      <>
         <ScrollProgress />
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
      </>
   );
 }
