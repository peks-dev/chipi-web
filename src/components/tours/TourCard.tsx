"use client";

import { ArrowRight, Clock3, Lock, MapPinned, Users, Wallet } from "lucide-react";
import {
   formatCurrency,
   formatDuration,
   getIntensityMeta,
   getMinPrice,
   getTourAccent,
   getTourCategoryTags,
   hasPrivatePricing,
   hasSharedPricing,
} from "./utils";
import type { TourDiscoveryItem } from "./types";
import { useLocale } from "@/i18n/LocaleProvider";

interface TourCardProps {
   tour: TourDiscoveryItem;
   onOpen: () => void;
}

function IntensityDots({
   value,
   accentColor,
}: {
   value: number;
   accentColor: string;
}) {
   return (
      <div className="flex items-center justify-center gap-1.5">
         {Array.from({ length: 5 }).map((_, index) => (
            <span
               key={index}
               className="h-2.5 w-2.5 rounded-full"
               style={{
                  backgroundColor:
                     index < value
                        ? accentColor
                        : "color-mix(in srgb, var(--border) 75%, transparent)",
               }}
            />
         ))}
      </div>
   );
}

export function TourCard({ tour, onOpen }: TourCardProps) {
   const { locale, dictionary } = useLocale();
   const accent = getTourAccent(tour, locale);
   const intensity = getIntensityMeta(tour.intensity, locale);
   const tags = getTourCategoryTags(tour, locale);
   const minPrice = getMinPrice(tour);

   // Obtener la imagen del destino principal
   const primaryDestination = tour.destinations.find((d) => d.isPrimary);
   const backgroundImage =
      primaryDestination?.imageUrl && primaryDestination.imageUrl.length > 0
         ? primaryDestination.imageUrl[0]
         : null;

   return (
      <button
         type="button"
         onClick={onOpen}
         className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-background-top px-3 py-3 text-left transition-all duration-200 hover:-translate-y-1 sm:rounded-[1.75rem]"
         style={
            {
               "--accent": accent.color,
               boxShadow: "0 24px 50px rgba(58,30,12,0.12)",
            } as React.CSSProperties
         }
         onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = `0 24px 50px color-mix(in srgb, ${accent.color} 12%, transparent)`;
         }}
         onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = "0 24px 50px rgba(58,30,12,0.12)";
         }}
      >
         {backgroundImage && (
            <div
               className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl sm:rounded-[1.75rem]"
               style={{ zIndex: 0 }}
            >
               <div
                  className="absolute left-0 right-0 top-0 h-[55%]"
                  style={{
                     backgroundImage: `url('${backgroundImage}')`,
                     backgroundSize: "cover",
                     backgroundPosition: "center 40%",
                     maskImage: `linear-gradient(
                   to bottom,
                   black 0%,
                   black 30%,
                   rgba(0,0,0,0.6) 55%,
                   rgba(0,0,0,0.15) 80%,
                   transparent 100%
                 )`,
                     WebkitMaskImage: `linear-gradient(
                   to bottom,
                   black 0%,
                   black 30%,
                   rgba(0,0,0,0.6) 55%,
                   rgba(0,0,0,0.15) 80%,
                   transparent 100%
                 )`,
                     opacity: 0.65,
                  }}
               />
            </div>
         )}
         <div className="relative z-10 flex flex-col">
            <div className="flex flex-col items-start">
               <div className="flex flex-wrap items-center gap-2">
                  <span
                     className="rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]"
                     style={{
                        borderColor: accent.color,
                        color: accent.color,
                        backgroundColor:
                           "color-mix(in srgb, var(--background) 70%, transparent)",
                     }}
                  >
                     {accent.typeLabel}
                  </span>
                  {hasSharedPricing(tour) ? (
                     <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background/72 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground/68 backdrop-blur-sm">
                        <Users className="h-3.5 w-3.5" />
                        {dictionary.toursPage.card.sharedOption}
                     </span>
                  ) : null}
                  {hasPrivatePricing(tour) ? (
                     <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background/72 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground/68 backdrop-blur-sm">
                        <Lock className="h-3.5 w-3.5" />
                        {dictionary.toursPage.card.privateOption}
                     </span>
                  ) : null}
               </div>
               <h2 className="my-3 text-[1.6rem] leading-none sm:text-[1.75rem]">
                  {tour.name}
               </h2>
            </div>

            <p className="line-clamp-3 text-sm leading-6 text-foreground/68 sm:leading-7">
               {tour.shortDescription}
            </p>

            <div className="flex flex-wrap gap-2 py-3">
               {tags.map((tag) => (
                  <span
                     key={tag}
                     className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-foreground/62"
                  >
                     {tag}
                  </span>
               ))}
            </div>
         </div>

         <div className="grid grid-cols-3 border-t border-border">
            <div className="flex flex-col items-center gap-2 py-2">
               <Clock3 className="h-4 w-4 text-foreground/45" />
               <div className="text-center">
                  <p className="text-sm font-semibold">
                     {formatDuration(tour.durationHours)}
                  </p>
                  <p className="text-[0.62rem] uppercase tracking-[0.2em] text-foreground/42">
                     {dictionary.toursPage.card.duration}
                  </p>
               </div>
            </div>

            <div className="flex flex-col items-center gap-2 border-x border-border py-2">
               <Wallet className="h-4 w-4 text-foreground/45" />
               <div className="text-center">
                  <p className="text-sm font-semibold">
                     {minPrice
                        ? formatCurrency(
                             minPrice.amount,
                             locale,
                             minPrice.currency,
                          )
                        : "—"}
                  </p>
                  <p className="text-[0.62rem] uppercase tracking-[0.2em] text-foreground/42">
                     {dictionary.toursPage.card.from}
                  </p>
               </div>
            </div>

            <div className="flex flex-col items-center gap-2 py-2">
               <MapPinned className="h-4 w-4 text-foreground/45" />
               <div className="text-center">
                  <IntensityDots
                     value={tour.intensity}
                     accentColor={accent.color}
                  />
                  <p className="mt-1 text-[0.62rem] uppercase tracking-[0.2em] text-foreground/42">
                     {intensity.label}
                  </p>
               </div>
            </div>
         </div>

         {/* Footer card */}
         <div
            className="flex items-center justify-between gap-3 border-t border-border px-2 pt-2 text-sm text-foreground/62 transition-colors group-hover:text-(--accent)"
            style={{ "--accent": accent.color } as React.CSSProperties}
         >
            <span className="min-w-0 truncate">{tour.dominantExperience}</span>
            <span className="inline-flex items-center gap-2 font-medium">
               {dictionary.toursPage.card.viewTour}{" "}
               <ArrowRight className="h-4 w-4" />
            </span>
         </div>
      </button>
   );
}
