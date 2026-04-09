"use client";

import type { ReactNode, RefObject } from "react";
import { useLocale } from "@/i18n/LocaleProvider";

import type { GalleryItem } from "./types";

interface GallerySlideContentProps {
   indicators: ReactNode;
   controlls: ReactNode;
   detailsRef: RefObject<HTMLDivElement | null>;
   item: GalleryItem;
}

export default function GallerySlideContent({
   indicators,
   controlls,
   detailsRef,
   item,
}: GallerySlideContentProps) {
   const { dictionary } = useLocale();

   return (
      <div
         ref={detailsRef}
         className="w-full rounded-3xl p-4 backdrop-blur-md sm:p-6"
         style={{
            border:
               "1px solid color-mix(in srgb, var(--border) 52%, transparent)",
            background:
               "color-mix(in srgb, var(--background-top) 60%, transparent)",
         }}
      >
         <div className="flex items-center gap-4 mb-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em]">
               {dictionary.landing.gallery.eyebrow}
            </p>
            {indicators}
         </div>

         <h2
            id="gallery-section-title"
            className="text-4xl leading-none sm:text-5xl"
         >
            {item.title}
         </h2>
         <p className="mt-5 max-w-xs text-sm leading-6 sm:text-base">
            {item.subtitle}
         </p>

         <div className="mt-2 flex items-center gap-4">
            <div className="min-w-0 flex-1">{controlls}</div>
         </div>
      </div>
   );
}
