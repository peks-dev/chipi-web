import Hero from "./Hero";
import CarruselDestinations from "./CarruselDestinations";

export default function WelcomeSection() {
   return (
      <section className="flex min-h-svh flex-col justify-center gap-8 px-4 sm:px-6 md:gap-10 max-w-6xl mx-auto">
         <Hero />
         <CarruselDestinations />
      </section>
   );
}
