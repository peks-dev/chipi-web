"use client";

import { Button } from "@/components/layout/Button";
import { formatCurrency, formatDuration } from "./utils";
import type { TourFilterOption, TourIntensityOption } from "./types";

interface ToursFiltersProps {
   experiences: TourFilterOption[];
   intensities: TourIntensityOption[];
   selectedExperiences: string[];
   selectedIntensities: number[];
   maxDuration: number;
   maxBudget: number;
   durationBounds: {
      min: number;
      max: number;
   };
   budgetBounds: {
      min: number;
      max: number;
   };
   resultCount: number;
   activeFilterCount: number;
   isMobileOpen: boolean;
   onToggleExperience: (value: string) => void;
   onToggleIntensity: (value: number) => void;
   onDurationChange: (value: number) => void;
   onBudgetChange: (value: number) => void;
   onReset: () => void;
   onCloseMobile: () => void;
}

function FilterChip({
   active,
   label,
   onClick,
}: {
   active: boolean;
   label: string;
   onClick: () => void;
}) {
   return (
      <button
         type="button"
         onClick={onClick}
         className={[
            "rounded-full border px-2 py-1 text-left text-xs transition-all",
            active
               ? "border-button bg-button text-background shadow-[0_10px_25px_rgba(122,74,42,0.18)]"
               : "border-border text-button hover:border-button hover:text-button",
         ].join(" ")}
      >
         <span className="block font-medium">{label}</span>
      </button>
   );
}

function FiltersContent({
   experiences,
   intensities,
   selectedExperiences,
   selectedIntensities,
   maxDuration,
   maxBudget,
   durationBounds,
   budgetBounds,
   resultCount,
   onToggleExperience,
   onToggleIntensity,
   onDurationChange,
   onBudgetChange,
   onReset,
   onCloseMobile,
   showCloseButton,
}: Omit<ToursFiltersProps, "activeFilterCount" | "isMobileOpen"> & {
   showCloseButton: boolean;
}) {
   return (
      <>
         <div className="flex items-center justify-between py-4">
            <div>
               <p className="text-sm font-semibold uppercase tracking-[0.22em] text-foreground/45">
                  Filtros
               </p>
            </div>

            <div className="flex items-center gap-2">
               <Button variant="ghost" size="sm" onClick={onReset}>
                  Limpiar
               </Button>
               {showCloseButton ? (
                  <button
                     type="button"
                     onClick={onCloseMobile}
                     className="grid h-9 w-9 place-items-center rounded-full border border-border text-foreground/55"
                     aria-label="Cerrar filtros"
                  >
                     ✕
                  </button>
               ) : null}
            </div>
         </div>

         <div className="scrollbar-hidden flex-1 space-y-4 overflow-y-auto py-5">
            <section className="space-y-3">
               <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-foreground/45">
                     Tipo de experiencia
                  </span>
                  <span className="text-xs text-foreground/45">
                     {selectedExperiences.length} activas
                  </span>
               </div>

               <div className="flex flex-wrap gap-2.5">
                  {experiences.map((experience) => (
                     <FilterChip
                        key={experience.value}
                        active={selectedExperiences.includes(experience.value)}
                        label={experience.label}
                        onClick={() => onToggleExperience(experience.value)}
                     />
                  ))}
               </div>
            </section>

            <section className="space-y-3 pt-3">
               <div className="flex flex-wrap items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-foreground/45">
                     Intensidad física
                  </span>
                  <span className="text-xs text-foreground/45">
                     {selectedIntensities.length} activas
                  </span>
               </div>

               <div className="flex flex-wrap gap-2">
                  {intensities.map((intensity) => (
                     <FilterChip
                        key={intensity.value}
                        active={selectedIntensities.includes(intensity.value)}
                        label={intensity.label}
                        onClick={() => onToggleIntensity(intensity.value)}
                     />
                  ))}
               </div>
            </section>

            <section className="pt-2">
               <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-foreground/45">
                     Duración
                  </span>
                  <p className="mt-1 text-sm font-semibold text-button">
                     {formatDuration(maxDuration)}
                  </p>
               </div>

               <input
                  type="range"
                  min={durationBounds.min}
                  max={durationBounds.max}
                  step={1}
                  value={maxDuration}
                  onChange={(event) =>
                     onDurationChange(Number(event.currentTarget.value))
                  }
                  className="w-full accent-button"
               />
            </section>

            <section className="space-y-2 pt-2">
               <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-foreground/45">
                     Precio
                  </span>
                  <p className="text-sm font-semibold text-button">
                     {formatCurrency(maxBudget)}
                  </p>
               </div>

               <input
                  type="range"
                  min={budgetBounds.min}
                  max={budgetBounds.max}
                  step={50}
                  value={maxBudget}
                  onChange={(event) =>
                     onBudgetChange(Number(event.currentTarget.value))
                  }
                  className="w-full accent-button"
               />
            </section>
         </div>
      </>
   );
}

export function ToursFilters(props: ToursFiltersProps) {
   return (
      <>
         <div
            aria-hidden="true"
            onClick={props.onCloseMobile}
            className={[
               "fixed inset-0 z-40 bg-black/35 backdrop-blur-sm transition-opacity xl:hidden",
               props.isMobileOpen
                  ? "pointer-events-auto opacity-100"
                  : "pointer-events-none opacity-0",
            ].join(" ")}
         />

         <aside
            className={[
               "fixed inset-y-0 left-0 z-50 flex w-full max-w-sm flex-col bg-background px-5 pt-20 shadow-[0_24px_60px_rgba(58,30,12,0.18)] transition-transform duration-300 sm:max-w-md xl:hidden",
               props.isMobileOpen ? "translate-x-0" : "-translate-x-[105%]",
            ].join(" ")}
         >
            <FiltersContent {...props} showCloseButton />
         </aside>

         <aside
            data-tour-filters-desktop
            className="hidden xl:flex xl:w-88 xl:shrink-0 xl:flex-col"
         >
            <div className="sticky top-20 flex h-[calc(100dvh-5rem)] flex-col pr-6">
               <FiltersContent {...props} showCloseButton={false} />
            </div>
         </aside>
      </>
   );
}
