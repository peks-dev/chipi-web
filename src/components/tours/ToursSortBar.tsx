"use client";

import { Search, Users } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { EXCHANGE_RATES } from "./constants";
import type { DisplayCurrency } from "./types";

type SortMode =
   | "recommended"
   | "price-asc"
   | "price-desc"
   | "duration-asc";

const CURRENCY_OPTIONS = Object.keys(EXCHANGE_RATES) as DisplayCurrency[];

interface ToursSortBarProps {
   sortMode: SortMode;
   searchQuery: string;
   resultCount: number;
   activeFilterCount: number;
   sharedOnly: boolean;
   currency: DisplayCurrency;
   onSortChange: (value: SortMode) => void;
   onSearchChange: (value: string) => void;
   onOpenFilters: () => void;
   onToggleSharedOnly: () => void;
   onCurrencyChange: (value: DisplayCurrency) => void;
}

export function ToursSortBar({
   sortMode,
   searchQuery,
   resultCount,
   activeFilterCount,
   sharedOnly,
   currency,
   onSortChange,
   onSearchChange,
   onOpenFilters,
   onToggleSharedOnly,
   onCurrencyChange,
}: ToursSortBarProps) {
   const { dictionary } = useLocale();
   const sortOptions: Array<{ value: SortMode; label: string }> = [
      {
         value: "recommended",
         label: dictionary.toursPage.sortOptions.recommended,
      },
      {
         value: "price-asc",
         label: dictionary.toursPage.sortOptions.priceAsc,
      },
      {
         value: "price-desc",
         label: dictionary.toursPage.sortOptions.priceDesc,
      },
      {
         value: "duration-asc",
         label: dictionary.toursPage.sortOptions.durationAsc,
      },
   ];

   return (
      <div className="fixed inset-x-0 bottom-0 z-25 border-t border-border bg-background/95 px-4 py-3 backdrop-blur md:px-6">
         <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="flex items-center justify-between gap-4">
               <div className="min-w-0 flex items-center gap-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-foreground/45">
                     {dictionary.toursPage.sort}
                  </p>
                  <p className="text-xs text-foreground/60 sm:text-sm">
                     {dictionary.toursPage.resultSummary.replace(
                        "{count}",
                        String(resultCount),
                     )}
                     {activeFilterCount > 0
                        ? ` · ${dictionary.toursPage.filtersSummary.replace("{count}", String(activeFilterCount))}`
                        : ""}
                  </p>
               </div>
               <button
                  type="button"
                  onClick={onOpenFilters}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-2 text-sm font-medium text-foreground xl:hidden"
               >
                  {dictionary.toursPage.filters}
                  {activeFilterCount > 0 ? (
                     <span className="grid h-5 w-5 place-items-center rounded-full bg-button text-[0.7rem] text-background">
                        {activeFilterCount}
                     </span>
                  ) : null}
               </button>
            </div>

            <div className="flex flex-1 flex-wrap gap-2">
               <button
                  type="button"
                  onClick={onToggleSharedOnly}
                  className={[
                     "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs transition-colors sm:text-sm",
                     sharedOnly
                        ? "border-button bg-button text-background"
                        : "border-border bg-background text-foreground/72 hover:border-button hover:text-button",
                  ].join(" ")}
               >
                  <Users className="h-3.5 w-3.5" />
                  {dictionary.toursPage.quickFilters.sharedOption}
               </button>
               {sortOptions.map((option) => (
                  <button
                     key={option.value}
                     type="button"
                     onClick={() => onSortChange(option.value)}
                     className={[
                        "rounded-full border px-2 py-1 text-xs transition-colors sm:text-sm",
                        sortMode === option.value
                           ? "border-button bg-button text-background"
                           : "border-border text-button hover:border-button hover:text-button",
                     ].join(" ")}
                  >
                     {option.label}
                  </button>
               ))}

               <div
                  role="group"
                  aria-label={dictionary.toursPage.currencyToggle}
                  className="ml-auto flex rounded-full border border-border p-0.5 lg:ml-0"
               >
                  {CURRENCY_OPTIONS.map((option) => (
                     <button
                        key={option}
                        type="button"
                        onClick={() => onCurrencyChange(option)}
                        aria-pressed={currency === option}
                        className={[
                           "rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors sm:text-sm",
                           currency === option
                              ? "bg-button text-background"
                              : "text-foreground/55 hover:text-button",
                        ].join(" ")}
                     >
                        {option}
                     </button>
                  ))}
               </div>
            </div>

            <label className="relative min-w-full lg:ml-auto lg:min-w-72 lg:max-w-xs">
               <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-foreground/35">
                  <Search className="h-4 w-4" />
               </span>
               <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) =>
                     onSearchChange(event.currentTarget.value)
                  }
                  placeholder={dictionary.toursPage.searchPlaceholder}
                  className="w-full rounded-full border border-border bg-background px-10 py-2.5 text-sm outline-none transition-colors placeholder:text-foreground/35 focus:border-button"
               />
            </label>
         </div>
      </div>
   );
}
