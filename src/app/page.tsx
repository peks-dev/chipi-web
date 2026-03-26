import Hero from "@/components/landing/Hero";
import WelcomeSection from "@/components/landing/welcome/Index";

export default function Home() {
   return (
      <div className="mx-auto w-full max-w-5xl px-6 space-y-24">
         <div>
            <WelcomeSection />
            {/* Test: Supabase Data */}
            <Hero />
         </div>
      </div>
   );
}
