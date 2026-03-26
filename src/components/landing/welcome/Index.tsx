import Hero from "./Hero";
import CarruselDestinations from "./CarruselDestinations";

export default function WelcomeSection() {
   return (
      <section className="flex flex-col h-screen justify-center gap-7">
         <Hero />
         <CarruselDestinations />
      </section>
   );
}
