"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface DestinationCarouselProps {
   titulo: string;
   descripcion?: string;
   destinos: unknown[];
   renderNode: (value: unknown) => ReactNode;
}

export function DestinationCarouselUI({
   titulo,
   descripcion,
   destinos,
   renderNode,
}: DestinationCarouselProps) {
   const trackRef = useRef<HTMLDivElement>(null);
   const [canScrollPrev, setCanScrollPrev] = useState(false);
   const [canScrollNext, setCanScrollNext] = useState(false);

   const updateScrollState = useCallback(() => {
      const track = trackRef.current;
      if (!track) return;

      const maxScrollLeft = track.scrollWidth - track.clientWidth;
      setCanScrollPrev(track.scrollLeft > 4);
      setCanScrollNext(track.scrollLeft < maxScrollLeft - 4);
   }, []);

   useEffect(() => {
      const track = trackRef.current;
      if (!track) return;

      updateScrollState();

      const resizeObserver = new ResizeObserver(updateScrollState);
      resizeObserver.observe(track);
      track.addEventListener("scroll", updateScrollState, { passive: true });

      return () => {
         resizeObserver.disconnect();
         track.removeEventListener("scroll", updateScrollState);
      };
   }, [destinos.length, updateScrollState]);

   const scrollByPage = useCallback((direction: "prev" | "next") => {
      const track = trackRef.current;
      if (!track) return;

      const firstCard = track.querySelector<HTMLElement>("[data-carousel-card]");
      const distance = firstCard
         ? firstCard.offsetWidth + 16
         : track.clientWidth * 0.85;

      track.scrollBy({
         left: direction === "next" ? distance : -distance,
         behavior: "smooth",
      });
   }, []);

   return (
      <section className="flex w-full max-w-full flex-col gap-4" aria-label={titulo}>
         <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
            <header className="flex min-w-0 flex-col gap-1 px-1">
               <h2 className="text-xl font-bold leading-tight">{titulo}</h2>
               {descripcion && (
                  <p className="max-w-2xl text-sm leading-6 text-foreground/60">
                     {descripcion}
                  </p>
               )}
            </header>

            {destinos.length > 1 && (
               <div className="hidden shrink-0 items-center gap-2 sm:flex">
                  <button
                     type="button"
                     onClick={() => scrollByPage("prev")}
                     disabled={!canScrollPrev}
                     className="grid h-9 w-9 place-items-center rounded-full border border-button bg-button text-background shadow-sm transition-colors hover:brightness-110 active:brightness-90 disabled:cursor-not-allowed disabled:border-border disabled:bg-surface disabled:text-foreground/35 disabled:shadow-none"
                     aria-label="Ver opciones anteriores"
                  >
                     <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                     type="button"
                     onClick={() => scrollByPage("next")}
                     disabled={!canScrollNext}
                     className="grid h-9 w-9 place-items-center rounded-full border border-button bg-button text-background shadow-sm transition-colors hover:brightness-110 active:brightness-90 disabled:cursor-not-allowed disabled:border-border disabled:bg-surface disabled:text-foreground/35 disabled:shadow-none"
                     aria-label="Ver más opciones"
                  >
                     <ChevronRight className="h-4 w-4" />
                  </button>
               </div>
            )}
         </div>

         <div className="relative w-full max-w-full overflow-hidden py-1">
            <div
               ref={trackRef}
               role="list"
               aria-roledescription="carousel"
               aria-label={titulo}
               className="scrollbar-hidden flex max-w-full snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 scroll-smooth px-4 pb-1 sm:gap-4 sm:scroll-px-5 sm:px-5"
            >
               {destinos.map((card, index) => (
                  <div
                     key={index}
                     role="listitem"
                     data-carousel-card
                     className="min-w-[min(82vw,19rem)] max-w-[19rem] snap-start sm:min-w-[20rem] sm:max-w-[20rem] lg:min-w-[21rem] lg:max-w-[21rem]"
                  >
                     {renderNode(card)}
                  </div>
               ))}
            </div>
         </div>
      </section>
   );
}
