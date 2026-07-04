"use client";

import {
   startTransition,
   useDeferredValue,
   useEffect,
   useEffectEvent,
   useLayoutEffect,
   useMemo,
   useRef,
   useState,
} from "react";
import gsap from "gsap";
import { usePathname, useRouter } from "next/navigation";
import { TourCard } from "./TourCard";
import { TourDetailModal } from "./TourDetailModal";
import { ToursFilters } from "./ToursFilters";
import { ToursHero } from "./ToursHero";
import { ToursSortBar } from "./ToursSortBar";
import {
   getFilterMatchScore,
   getMinPriceUsd,
   getTourSearchText,
   hasSharedPricing,
} from "./utils";
import type { DisplayCurrency, ToursDiscoveryData } from "./types";
import { useLocale } from "@/i18n/LocaleProvider";

type SortMode =
   | "recommended"
   | "price-asc"
   | "price-desc"
   | "duration-asc";

interface ToursDiscoveryProps {
   data: ToursDiscoveryData;
   initialSelectedTourId: string | null;
}

function getAbsoluteUrl(pathnameWithQuery: string) {
   return pathnameWithQuery.startsWith("http")
      ? pathnameWithQuery
      : `${window.location.protocol}//${window.location.host}${pathnameWithQuery}`;
}

function canShare(data: ShareData) {
   return navigator.canShare ? navigator.canShare(data) : Boolean(navigator.share);
}

function toggleString(values: string[], value: string) {
   return values.includes(value)
      ? values.filter((current) => current !== value)
      : [...values, value];
}

function toggleNumber(values: number[], value: number) {
   return values.includes(value)
      ? values.filter((current) => current !== value)
      : [...values, value];
}

export function ToursDiscovery({
   data,
   initialSelectedTourId,
}: ToursDiscoveryProps) {
   const { locale, dictionary } = useLocale();
   const sectionRef = useRef<HTMLElement | null>(null);
   const sortBarRef = useRef<HTMLDivElement | null>(null);
   const cardsGridRef = useRef<HTMLUListElement | null>(null);
   const router = useRouter();
   const pathname = usePathname();
   const [selectedExperiences, setSelectedExperiences] = useState<string[]>([]);
   const [selectedIntensities, setSelectedIntensities] = useState<number[]>([]);
   const [maxDuration, setMaxDuration] = useState(data.bounds.maxDuration);
   const [maxBudget, setMaxBudget] = useState(data.bounds.maxBudget);
   const [sortMode, setSortMode] = useState<SortMode>("recommended");
   const [searchQuery, setSearchQuery] = useState("");
   const [sharedOnly, setSharedOnly] = useState(false);
   const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
   const [selectedTourId, setSelectedTourId] = useState<string | null>(
      initialSelectedTourId,
   );
   const [previousInitialSelectedTourId, setPreviousInitialSelectedTourId] =
      useState(initialSelectedTourId);
   const [shareFeedback, setShareFeedback] = useState<string | null>(null);
   const localeDefaultCurrency: DisplayCurrency =
      locale === "es" ? "MXN" : "USD";
   const [currency, setCurrency] = useState<DisplayCurrency>(
      localeDefaultCurrency,
   );
   const [lastLocale, setLastLocale] = useState(locale);

   const deferredSearchQuery = useDeferredValue(searchQuery);

   if (initialSelectedTourId !== previousInitialSelectedTourId) {
      setPreviousInitialSelectedTourId(initialSelectedTourId);
      setSelectedTourId(initialSelectedTourId);
   }

   // The displayed currency follows the active language; a manual toggle
   // override lasts until the language changes again.
   if (locale !== lastLocale) {
      setLastLocale(locale);
      setCurrency(localeDefaultCurrency);
   }

   useEffect(() => {
      const root = document.getElementById("app-scroll-container");
      const body = document.body;
      const html = document.documentElement;

      const shouldLock = isMobileFiltersOpen || Boolean(selectedTourId);

      if (root) {
         root.style.overflow = shouldLock ? "hidden" : "";
      }

      body.style.overflow = shouldLock ? "hidden" : "";
      html.style.overflow = shouldLock ? "hidden" : "";

      return () => {
         if (root) {
            root.style.overflow = "";
         }
         body.style.overflow = "";
         html.style.overflow = "";
      };
   }, [isMobileFiltersOpen, selectedTourId]);

   function buildTourUrl(tourId: string | null) {
      const params = new URLSearchParams(window.location.search);

      if (tourId) {
         params.set("tour", tourId);
      } else {
         params.delete("tour");
      }

      const query = params.toString();
      return query ? `${pathname}?${query}` : pathname;
   }

   const handleEscape = useEffectEvent(() => {
      setSelectedTourId(null);
      setShareFeedback(null);

      startTransition(() => {
         router.replace(buildTourUrl(null), { scroll: false });
      });
   });

   useEffect(() => {
      if (!selectedTourId) {
         return;
      }

      const onKeyDown = (event: KeyboardEvent) => {
         if (event.key === "Escape") {
            handleEscape();
         }
      };

      window.addEventListener("keydown", onKeyDown);

      return () => {
         window.removeEventListener("keydown", onKeyDown);
      };
   }, [selectedTourId]);

   function openTour(tourId: string) {
      setSelectedTourId(tourId);
      setShareFeedback(null);

      startTransition(() => {
         router.replace(buildTourUrl(tourId), { scroll: false });
      });
   }

   function closeTour() {
      setSelectedTourId(null);
      setShareFeedback(null);

      startTransition(() => {
         router.replace(buildTourUrl(null), { scroll: false });
      });
   }

   useEffect(() => {
      if (!shareFeedback) {
         return;
      }

      const timeoutId = window.setTimeout(() => {
         setShareFeedback(null);
      }, 2200);

      return () => window.clearTimeout(timeoutId);
   }, [shareFeedback]);

   async function shareCurrentTourLink() {
      if (!selectedTourId) {
         return;
      }

      const pathnameWithQuery = buildTourUrl(selectedTourId);
      const url = getAbsoluteUrl(pathnameWithQuery);
      const selectedTour =
         data.tours.find((tour) => tour.id === selectedTourId) ?? null;

      const shareData: ShareData = {
         title:
            selectedTour?.name ?? dictionary.toursPage.detail.shareTitleFallback,
         text:
            selectedTour?.shortDescription ??
            dictionary.toursPage.detail.shareTextFallback,
         url,
      };

      if (canShare(shareData)) {
         try {
            await navigator.share(shareData);
            return;
         } catch (error) {
            if (
               error instanceof DOMException &&
               error.name === "AbortError"
            ) {
               return;
            }
         }
      }

      try {
         await navigator.clipboard.writeText(url);
         setShareFeedback(dictionary.toursPage.detail.copiedLink);
      } catch {
         setShareFeedback(dictionary.toursPage.detail.shareFailed);
      }
   }

   function resetFilters() {
      setSelectedExperiences([]);
      setSelectedIntensities([]);
      setMaxDuration(data.bounds.maxDuration);
      setMaxBudget(data.bounds.maxBudget);
      setSearchQuery("");
      setSharedOnly(false);
      setSortMode("recommended");
   }

   const activeFilterCount =
      selectedExperiences.length +
      selectedIntensities.length +
      (maxDuration < data.bounds.maxDuration ? 1 : 0) +
      (maxBudget < data.bounds.maxBudget ? 1 : 0) +
      (sharedOnly ? 1 : 0);

   const normalizedSearch = deferredSearchQuery.trim().toLowerCase();

   // Pre-compute searchText for all tours — expensive operation done once
   const toursWithSearchIndex = useMemo(
      () =>
         data.tours.map((tour) => ({
            tour,
            searchText: getTourSearchText(tour, locale),
         })),
      [data.tours, locale],
   );

   const visibleTours = useMemo(() => {
      return toursWithSearchIndex
         .filter(({ tour, searchText }) => {
            if (
               selectedExperiences.length > 0 &&
               !selectedExperiences.includes(tour.dominantExperience)
            ) {
               return false;
            }

            if (
               selectedIntensities.length > 0 &&
               !selectedIntensities.includes(tour.intensity)
            ) {
               return false;
            }

            if (tour.durationHours > maxDuration) {
               return false;
            }

            if ((getMinPriceUsd(tour) ?? 0) > maxBudget) {
               return false;
            }

            if (sharedOnly && !hasSharedPricing(tour)) {
               return false;
            }

            if (normalizedSearch.length > 0) {
               return searchText.includes(normalizedSearch);
            }

            return true;
         })
         .sort((left, right) => {
            const leftTour = left.tour;
            const rightTour = right.tour;

            if (sortMode === "price-asc") {
               return (
                  (getMinPriceUsd(leftTour) ?? 0) -
                  (getMinPriceUsd(rightTour) ?? 0)
               );
            }

            if (sortMode === "price-desc") {
               return (
                  (getMinPriceUsd(rightTour) ?? 0) -
                  (getMinPriceUsd(leftTour) ?? 0)
               );
            }

            if (sortMode === "duration-asc") {
               return leftTour.durationHours - rightTour.durationHours;
            }

            const rightScore = getFilterMatchScore(
               rightTour,
               selectedExperiences,
               selectedIntensities,
               maxDuration,
               maxBudget,
               data.bounds.maxDuration,
               data.bounds.maxBudget,
            );
            const leftScore = getFilterMatchScore(
               leftTour,
               selectedExperiences,
               selectedIntensities,
               maxDuration,
               maxBudget,
               data.bounds.maxDuration,
               data.bounds.maxBudget,
            );

            if (rightScore !== leftScore) {
               return rightScore - leftScore;
            }

            if (leftTour.intensity !== rightTour.intensity) {
               return leftTour.intensity - rightTour.intensity;
            }

            const leftPrice = getMinPriceUsd(leftTour) ?? 0;
            const rightPrice = getMinPriceUsd(rightTour) ?? 0;

            if (leftPrice !== rightPrice) {
               return leftPrice - rightPrice;
            }

            return leftTour.name.localeCompare(rightTour.name, locale === "es" ? "es-MX" : "en-US");
         })
         .map(({ tour }) => tour);
   }, [
      toursWithSearchIndex,
      selectedExperiences,
      selectedIntensities,
      maxDuration,
      maxBudget,
      sharedOnly,
      normalizedSearch,
      sortMode,
      data.bounds,
      locale,
   ]);

   const selectedTour =
      visibleTours.find((tour) => tour.id === selectedTourId) ??
      data.tours.find((tour) => tour.id === selectedTourId) ??
      null;

   useLayoutEffect(() => {
      const reduceMotion = window.matchMedia(
         "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reduceMotion) {
         return;
      }

      const ctx = gsap.context(() => {
         const heroItems = sectionRef.current?.querySelectorAll("[data-tour-hero]");
         const filtersDesktop = sectionRef.current?.querySelector(
            "[data-tour-filters-desktop]",
         );
         const cards = cardsGridRef.current?.children ?? [];

         if (heroItems && heroItems.length > 0) {
            gsap.set(heroItems, { opacity: 0, y: 18, filter: "blur(8px)" });
         }

         if (filtersDesktop) {
            gsap.set(filtersDesktop, {
               opacity: 0,
               x: -18,
               filter: "blur(8px)",
            });
         }

         if (cards.length > 0) {
            gsap.set(cards, { opacity: 0, y: 18, filter: "blur(8px)" });
         }

         if (heroItems && heroItems.length > 0) {
            gsap.to(heroItems, {
               opacity: 1,
               y: 0,
               filter: "blur(0px)",
               duration: 0.7,
               stagger: 0.07,
               ease: "power3.out",
               clearProps: "opacity,transform,filter",
            });
         }

         if (filtersDesktop) {
            gsap.to(filtersDesktop, {
               opacity: 1,
               x: 0,
               filter: "blur(0px)",
               duration: 0.65,
               ease: "power3.out",
               delay: 0.08,
               clearProps: "opacity,transform,filter",
            });
         }

         if (cards.length > 0) {
            gsap.to(cards, {
               opacity: 1,
               y: 0,
               filter: "blur(0px)",
               duration: 0.6,
               stagger: 0.045,
               ease: "power3.out",
               delay: 0.12,
               clearProps: "opacity,transform,filter",
            });
         }

         if (sortBarRef.current) {
            gsap.set(sortBarRef.current, { opacity: 1 });
         }
      }, sectionRef);

      return () => ctx.revert();
   }, []);

   return (
      <section ref={sectionRef} className="w-full relative">
         <ToursHero
            totalTours={data.tours.length}
            minBudget={data.bounds.minBudget}
            maxBudget={data.bounds.maxBudget}
            currency={currency}
         />

         <div
            className="relative mx-auto flex w-full max-w-7xl flex-col xl:flex-row xl:gap-8"
            id="catalog-section"
         >
            <ToursFilters
               experiences={data.experiences}
               intensities={data.intensities}
               selectedExperiences={selectedExperiences}
               selectedIntensities={selectedIntensities}
               maxDuration={maxDuration}
               maxBudget={maxBudget}
               durationBounds={{
                  min: data.bounds.minDuration,
                  max: data.bounds.maxDuration,
               }}
               budgetBounds={{
                  min: data.bounds.minBudget,
                  max: data.bounds.maxBudget,
               }}
               currency={currency}
               activeFilterCount={activeFilterCount}
               isMobileOpen={isMobileFiltersOpen}
               onToggleExperience={(value) =>
                  setSelectedExperiences((current) =>
                     toggleString(current, value),
                  )
               }
               onToggleIntensity={(value) =>
                  setSelectedIntensities((current) =>
                     toggleNumber(current, value),
                  )
               }
               onDurationChange={setMaxDuration}
               onBudgetChange={setMaxBudget}
               onReset={resetFilters}
               onCloseMobile={() => setIsMobileFiltersOpen(false)}
            />

            <div className="min-w-0 flex flex-1 flex-col">
               <div ref={sortBarRef}>
                  <ToursSortBar
                     sortMode={sortMode}
                     searchQuery={searchQuery}
                     resultCount={visibleTours.length}
                     activeFilterCount={activeFilterCount}
                     sharedOnly={sharedOnly}
                     currency={currency}
                     onSortChange={setSortMode}
                     onSearchChange={setSearchQuery}
                     onOpenFilters={() => setIsMobileFiltersOpen(true)}
                     onToggleSharedOnly={() =>
                        setSharedOnly((current) => !current)
                     }
                     onCurrencyChange={setCurrency}
                  />
               </div>

               {visibleTours.length > 0 ? (
                  <div className="px-4 py-5 pb-44 sm:px-6 xl:px-0 xl:pb-32">
                     <ul
                        ref={cardsGridRef}
                        className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 2xl:grid-cols-3"
                     >
                        {visibleTours.map((tour) => (
                           <TourCard
                              key={tour.id}
                              tour={tour}
                              currency={currency}
                              onOpen={() => openTour(tour.id)}
                           />
                        ))}
                     </ul>
                  </div>
               ) : (
                  <div className="mx-4 mb-32 border border-dashed border-border bg-background-top px-6 py-16 text-center sm:mx-6 xl:mx-0 xl:mb-0">
                     <h2 className="text-4xl">{dictionary.toursPage.empty.title}</h2>
                     <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-foreground/64">
                        {dictionary.toursPage.empty.description}
                     </p>
                  </div>
               )}
            </div>
         </div>

         <TourDetailModal
            tour={selectedTour}
            isOpen={Boolean(selectedTour)}
            currency={currency}
            onClose={closeTour}
            onShare={shareCurrentTourLink}
            shareFeedback={shareFeedback}
         />
      </section>
   );
}
