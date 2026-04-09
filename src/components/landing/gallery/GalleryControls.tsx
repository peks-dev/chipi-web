"use client";

import Link from "next/link";
import { useLocale } from "@/i18n/LocaleProvider";

interface GalleryControlsProps {
   onNext: () => void;
   onPrevious: () => void;
}

export default function GalleryControls({
   onNext,
   onPrevious,
}: GalleryControlsProps) {
   const { dictionary } = useLocale();

   return (
      <div className="mt-2 flex items-center gap-3 sm:flex-row sm:items-center sm:justify-between">
         <div className="flex gap-2">
            <button
               type="button"
               onClick={onPrevious}
               className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-button bg-button text-background text-xl transition-all duration-200 hover:brightness-110 active:brightness-90"
               aria-label={dictionary.landing.gallery.previousCategory}
            >
               <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
               >
                  <path d="m15 18-6-6 6-6" />
               </svg>
            </button>
            <button
               type="button"
               onClick={onNext}
               className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-button bg-button text-background text-xl transition-all duration-200 hover:brightness-110 active:brightness-90"
               aria-label={dictionary.landing.gallery.nextCategory}
            >
               <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
               >
                  <path d="m9 18 6-6-6-6" />
               </svg>
            </button>
         </div>

         <div
            className="h-1 w-1 shrink-0 grow"
            style={{
               background:
                  "color-mix(in srgb, var(--gallery-accent) 72%, white)",
            }}
         />

         <Link
            href="/map"
            className="inline-flex h-10 items-center justify-center rounded-full border border-button bg-button px-5 text-sm font-semibold text-background transition-all duration-200 hover:brightness-110 active:brightness-90"
         >
            {dictionary.landing.gallery.exploreMap}
         </Link>
      </div>
   );
}
