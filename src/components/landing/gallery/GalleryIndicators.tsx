"use client";

import type { RefObject } from "react";
import { useLocale } from "@/i18n/LocaleProvider";

import type { GalleryItem } from "./types";

interface GalleryIndicatorsProps {
   activeIndex: number;
   items: GalleryItem[];
   railRef: RefObject<HTMLDivElement | null>;
   onSelect: (index: number) => void;
}

export default function GalleryIndicators({
   activeIndex,
   items,
   railRef,
   onSelect,
}: GalleryIndicatorsProps) {
   const { dictionary } = useLocale();

   return (
      <div
         ref={railRef}
         className="flex min-h-8 items-center justify-around grow overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
         {items.map((item, index) => {
            const isActive = index === activeIndex;

            return (
               <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelect(index)}
                  className="shrink-0 rounded-full"
                  aria-pressed={isActive}
                  aria-label={`${dictionary.landing.gallery.showCategory} ${item.title}`}
                  title={item.title}
               >
                  <span
                     className="block h-3 w-3 rounded-full"
                     style={{
                        borderColor: isActive
                           ? "color-mix(in srgb, var(--gallery-accent) 58%, white)"
                           : "rgba(255,255,255,0.28)",
                        backgroundColor: isActive
                           ? "color-mix(in srgb, var(--gallery-accent) 92%, white)"
                           : "rgba(255,255,255,0.16)",
                     }}
                  />
               </button>
            );
         })}
      </div>
   );
}
