"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import gsap from "gsap";
import { useLocale } from "@/i18n/LocaleProvider";

import GalleryControls from "./GalleryControls";
import GalleryIndicators from "./GalleryIndicators";
import GallerySlideContent from "./GallerySlideContent";
import GallerySlideMedia from "./GallerySlideMedia";
import type { GalleryItem } from "./types";
import { useGalleryAutoplay } from "./useGalleryAutoplay";

interface GallerySectionClientProps {
   items: GalleryItem[];
}

export default function GallerySectionClient({
   items,
}: GallerySectionClientProps) {
   const { dictionary } = useLocale();
   const [activeIndex, setActiveIndex] = useState(0);
   const frameRef = useRef<HTMLDivElement>(null);
   const imageRef = useRef<HTMLDivElement>(null);
   const detailsRef = useRef<HTMLDivElement>(null);
   const railRef = useRef<HTMLDivElement>(null);
   const activeIndexRef = useRef(0);

   const localizedItems = items.map((item, index) => ({
      ...item,
      ...dictionary.landing.gallery.items[index],
   }));

   const activeItem = localizedItems[activeIndex];

   useEffect(() => {
      activeIndexRef.current = activeIndex;
   }, [activeIndex]);

   const goToIndex = useCallback(
      (nextIndex: number) => {
         const total = items.length;
         const normalized = (nextIndex + total) % total;
         setActiveIndex(normalized);
      },
      [items.length],
   );

   const { restartAutoplay } = useGalleryAutoplay({
      itemCount: items.length,
      onAdvance: useCallback(() => {
         setActiveIndex((currentIndex) => (currentIndex + 1) % items.length);
      }, [items.length]),
   });

   useEffect(() => {
      if (!frameRef.current || !imageRef.current || !detailsRef.current) return;

      const reduceMotion = window.matchMedia(
         "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reduceMotion) {
         gsap.set([imageRef.current, detailsRef.current], {
            clearProps: "all",
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
         });
         if (railRef.current) {
            gsap.set(railRef.current.children, { opacity: 1 });
         }
         return;
      }

      const ctx = gsap.context(() => {
         gsap.fromTo(
            imageRef.current,
            {
               scale: 1.08,
               opacity: 0.45,
               filter: "blur(14px)",
            },
            {
               scale: 1,
               opacity: 1,
               filter: "blur(0px)",
               duration: 0.8,
               ease: "power3.out",
            },
         );

         gsap.set(detailsRef.current, { opacity: 1, y: 0 });

         if (railRef.current) {
            gsap.set(railRef.current.children, { opacity: 1, y: 0 });
         }
      }, frameRef);

      return () => ctx.revert();
   }, [activeIndex]);

   const handleSelect = (index: number) => {
      restartAutoplay();
      goToIndex(index);
   };

   const moveBy = (delta: number) => {
      restartAutoplay();
      goToIndex(activeIndexRef.current + delta);
   };

   return (
      <div className="relative h-[120svh] sm:h-[175svh]">
         <div className="sticky top-0 flex min-h-svh items-center sm:py-6">
            <div
               ref={frameRef}
               className="relative isolate h-screen w-full overflow-hidden border border-black/6 bg-surface shadow-[0_22px_80px_rgba(58,30,12,0.12)] sm:h-[calc(100svh-3rem)]"
               style={
                  {
                     "--gallery-accent": `var(${activeItem.accent})`,
                  } as CSSProperties
               }
            >
               <div ref={imageRef} className="absolute inset-0">
                  <GallerySlideMedia item={activeItem} />
               </div>

               <div className="relative flex h-full flex-col px-4 pb-4 pt-4 sm:px-6 sm:pb-6 sm:pt-6">
                  <div className="absolute bottom-4 left-1/2 z-10 w-[min(95%,26rem)] -translate-x-1/2 sm:bottom-6 sm:left-6 sm:w-full sm:max-w-md sm:translate-x-0">
                     <GallerySlideContent
                        detailsRef={detailsRef}
                        item={activeItem}
                        controlls={
                           <GalleryControls
                              onPrevious={() => moveBy(-1)}
                              onNext={() => moveBy(1)}
                           />
                        }
                        indicators={
                           <GalleryIndicators
                              activeIndex={activeIndex}
                              items={localizedItems}
                              railRef={railRef}
                              onSelect={handleSelect}
                           />
                        }
                     ></GallerySlideContent>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
}
