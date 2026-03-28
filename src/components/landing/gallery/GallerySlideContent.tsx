"use client";

import type { RefObject } from "react";

import type { GalleryItem } from "./types";

interface GallerySlideContentProps {
   detailsRef: RefObject<HTMLDivElement | null>;
   item: GalleryItem;
}

export default function GallerySlideContent({
   detailsRef,
   item,
}: GallerySlideContentProps) {
   return (
      <>
         <div className="flex items-start justify-between gap-3">
            <div
               className="max-w-52 rounded-full px-3 py-2 backdrop-blur-md"
               style={{
                  border: "1px solid color-mix(in srgb, var(--border) 48%, transparent)",
                  background:
                     "color-mix(in srgb, var(--background-top) 58%, transparent)",
               }}
            >
               <p className="text-[10px] font-semibold uppercase tracking-[0.32em]">
                  Península mexicana
               </p>
            </div>
         </div>

         <div className="flex flex-1 items-center">
            <div
               ref={detailsRef}
               className="w-full max-w-sm rounded-3xl p-5 backdrop-blur-md sm:max-w-md sm:p-6"
               style={{
                  border: "1px solid color-mix(in srgb, var(--border) 52%, transparent)",
                  background:
                     "color-mix(in srgb, var(--background-top) 60%, transparent)",
               }}
            >
               <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em]">
                  Tipos de destinos
               </p>
               <h2
                  id="gallery-section-title"
                  className="text-4xl leading-none sm:text-5xl"
               >
                  {item.title}
               </h2>
               <p className="mt-5 max-w-xs text-sm leading-6 sm:text-base">
                  {item.subtitle}
               </p>
               <div
                  className="mt-5 h-1 w-16"
                  style={{
                     background:
                        "color-mix(in srgb, var(--gallery-accent) 72%, white)",
                  }}
               />
            </div>
         </div>
      </>
   );
}
