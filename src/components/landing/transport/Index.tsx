import { Hotel, MapPin, Plane, type LucideIcon } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const FEATURES: { color: string; label: string }[] = [
   { color: "bg-cenote", label: "cancel free up to 24h before" },
   { color: "bg-museo", label: "price per trip, no complications" },
   { color: "bg-ruinas", label: "book with just 10% deposit" },
];

const DESTINATIONS: { label: string; Icon: LucideIcon }[] = [
   { label: "airports", Icon: Plane },
   { label: "hotels", Icon: Hotel },
   { label: "destinations", Icon: MapPin },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function FeatureItem({ color, label }: { color: string; label: string }) {
   return (
      <li className="flex items-center gap-3">
         <span className={`w-2 h-2 rounded-full shrink-0 ${color}`} />
         <p className="text-[20px] lg:text-2xl">{label}</p>
      </li>
   );
}

function DestinationCard({ label, Icon }: { label: string; Icon: LucideIcon }) {
   return (
      <li className="flex items-center justify-between bg-surface px-4 py-3 lg:w-100 rounded">
         <h3 className="text-[30px] lg:text-4xl capitalize">{label}</h3>
         <figure className="w-8 h-8">
            <Icon size={32} strokeWidth={2} aria-hidden />
         </figure>
      </li>
   );
}

// ─── Section ─────────────────────────────────────────────────────────────────

export default function TransportSection() {
   return (
      <section className="w-full">
         <div className="w-full px-6 flex flex-col gap-7 justify-around lg:flex-row">
            <header className="flex flex-col gap-2 z-10">
               <span className="text-xs md:text-sm font-semibold uppercase tracking-[0.28em]">
                  transport service
               </span>
               <h2 className="font-bold text-4xl md:text-5xl lg:text-6xl capitalize">
                  where to?
               </h2>
               <ul className="flex flex-col gap-3 mt-3">
                  {FEATURES.map((feature) => (
                     <FeatureItem key={feature.label} {...feature} />
                  ))}
               </ul>
            </header>

            <ul className="flex flex-col gap-3 max-w-xl">
               {DESTINATIONS.map((destination) => (
                  <DestinationCard key={destination.label} {...destination} />
               ))}
            </ul>
         </div>
      </section>
   );
}
