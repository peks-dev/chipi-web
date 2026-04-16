"use client";

import { Hotel, MapPin, Plane, type LucideIcon } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";

// ─── Data ────────────────────────────────────────────────────────────────────

const FEATURE_COLORS = ["bg-cenote", "bg-museo", "bg-ruinas"];

const DESTINATION_ICONS: LucideIcon[] = [Plane, Hotel, MapPin];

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
   const { dictionary } = useLocale();
   const features = dictionary.landing.transport.features.map(
      (label, index) => ({
         color: FEATURE_COLORS[index] ?? "bg-cenote",
         label,
      }),
   );
   const destinations = dictionary.landing.transport.destinations.map(
      (label, index) => ({
         label,
         Icon: DESTINATION_ICONS[index] ?? MapPin,
      }),
   );

   return (
      <section className="w-full py-6 px-4">
         <div className="w-full  flex flex-col gap-7 justify-around lg:flex-row">
            <header className="flex flex-col gap-2 z-10">
               <span className="text-xs md:text-sm font-semibold uppercase tracking-[0.28em] text-foreground/70">
                  {dictionary.landing.transport.eyebrow}
               </span>
               <h2 className="font-bold text-4xl md:text-5xl lg:text-6xl capitalize leading-tight">
                  {dictionary.landing.transport.title}
               </h2>
               <div className="w-12 h-0.5 bg-border" />
               <ul className="flex flex-col gap-3 mt-3">
                  {features.map((feature) => (
                     <FeatureItem key={feature.label} {...feature} />
                  ))}
               </ul>
            </header>

            <ul className="flex flex-col gap-3 max-w-xl justify-around">
               {destinations.map((destination) => (
                  <DestinationCard key={destination.label} {...destination} />
               ))}
            </ul>
         </div>
      </section>
   );
}
