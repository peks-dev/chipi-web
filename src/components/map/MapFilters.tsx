"use client";

import { useEffect, useRef } from "react";
import clsx from "clsx";
import gsap from "gsap";
import { X } from "lucide-react";
import type { DestinationType } from "./map.types";
import {
   ALL_TIPOS,
   TIPO_CSS_VAR,
   TIPO_ICONS,
   getTipoLabel,
} from "./map.constants";
import { useLocale } from "@/i18n/LocaleProvider";

interface MapFiltersProps {
   activeFilters: Set<DestinationType>;
   onToggle: (tipo: DestinationType) => void;
   onClear: () => void;
   counts: Partial<Record<DestinationType, number>>;
   atMaxFilters: boolean;
   hasActiveFilters: boolean;
}

export function MapFilters({
   activeFilters,
   onToggle,
   onClear,
   counts,
   atMaxFilters,
   hasActiveFilters,
}: MapFiltersProps) {
   const { locale, dictionary } = useLocale();
   const barRef = useRef<HTMLDivElement>(null);
   const chipsRef = useRef<HTMLDivElement>(null);

   useEffect(() => {
      const ctx = gsap.context(() => {
         // Barra: slide up desde abajo
         gsap.fromTo(
            barRef.current,
            { yPercent: 100 },
            { yPercent: 0, duration: 0.5, ease: "power3.out" },
         );

         // Chips: stagger con scale + opacity
         // fromTo con clearProps para que al terminar el inline style
         // no compita con las clases Tailwind (opacity-60, etc.)
         gsap.fromTo(
            chipsRef.current?.children ?? [],
            { opacity: 0, scale: 0.8 },
            {
               opacity: 1,
               scale: 1,
               stagger: 0.04,
               duration: 0.35,
               ease: "back.out(1.7)",
               delay: 0.1,
               clearProps: "opacity,transform",
            },
         );
      });

      return () => ctx.revert();
   }, []);

   return (
      <div ref={barRef} className="flex items-center">
         {/* ── Botón limpiar — sticky a la izquierda, siempre visible ── */}
         <div
            className="shrink-0 flex items-center pl-3 pr-2 py-2 border-r border-border"
            style={{ background: "var(--background)" }}
         >
            <button
               onClick={onClear}
               disabled={!hasActiveFilters}
               aria-label={dictionary.mapPage.clearFilters}
               suppressHydrationWarning
               title={
                  hasActiveFilters
                     ? dictionary.mapPage.seeAllDestinations
                     : dictionary.mapPage.noActiveFilters
               }
               className={clsx(
                  "flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium",
                  "border transition-all duration-200 select-none",
                  hasActiveFilters
                     ? "border-button text-button bg-button/10 hover:bg-button/20"
                     : "border-border text-foreground opacity-30 cursor-not-allowed",
               )}
               >
                  <X size={13} strokeWidth={2.5} />
               <span className="hidden sm:inline">
                  {dictionary.mapPage.clearFilters}
               </span>
               {/* En mobile solo el icono, en sm+ aparece el label */}
            </button>
         </div>

         {/* ── Chips de tipos — scrollable ── */}
         <div
            ref={chipsRef}
            className="flex gap-2 overflow-x-auto py-2 px-3 flex-1"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
         >
            {ALL_TIPOS.map((tipo) => {
               const isActive = activeFilters.has(tipo);
               // Bloqueado si ya hay 3 y este no está entre los activos
               const isBlocked = atMaxFilters && !isActive;
               const color = TIPO_CSS_VAR[tipo];
               const count = counts[tipo] ?? 0;
               const Icon = TIPO_ICONS[tipo];

               return (
                  <button
                     key={tipo}
                     onClick={() => !isBlocked && onToggle(tipo)}
                     aria-pressed={isActive}
                     disabled={isBlocked}
                     className={clsx(
                        "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium",
                        "whitespace-nowrap border transition-all duration-200 select-none",
                        isActive
                           ? "text-background-top shadow-md"
                           : isBlocked
                             ? "bg-surface text-foreground border-border opacity-25 cursor-not-allowed"
                             : "bg-surface text-foreground border-border opacity-60 hover:opacity-100",
                     )}
                     style={
                        isActive
                           ? { backgroundColor: color, borderColor: color }
                           : undefined
                     }
                  >
                     <Icon size={16} />
                     <span>{getTipoLabel(tipo, locale)}</span>
                     <span
                        className={clsx(
                           "text-[10px] font-semibold rounded-full px-1.5 py-0.5",
                           isActive ? "bg-black/20" : "bg-border",
                        )}
                     >
                        {count}
                     </span>
                  </button>
               );
            })}
         </div>
      </div>
   );
}
