"use client";

import Link from "next/link";

interface GalleryControlsProps {
   onNext: () => void;
   onPrevious: () => void;
}

export default function GalleryControls({
   onNext,
   onPrevious,
}: GalleryControlsProps) {
   return (
      <div
         className="flex flex-col gap-4 rounded-3xl p-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:px-5"
         style={{
            border: "1px solid color-mix(in srgb, var(--border) 52%, transparent)",
            background:
               "color-mix(in srgb, var(--background-top) 62%, transparent)",
         }}
      >
         <p className="max-w-lg text-sm leading-6">
            Abre el mapa para explorar ubicaciones, regiones y destinos
            populares dentro de cada categoría.
         </p>
         <div className="flex items-center gap-2">
            <button
               type="button"
               onClick={onPrevious}
               className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-button bg-button text-background text-xl transition-all duration-200 hover:brightness-110 active:brightness-90"
               aria-label="Categoría anterior"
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
               aria-label="Siguiente categoría"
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
            <Link
               href="/map"
               className="inline-flex h-10 items-center justify-center rounded-full border border-button bg-button px-5 text-sm font-semibold text-background transition-all duration-200 hover:brightness-110 active:brightness-90"
            >
               Explorar mapa
            </Link>
         </div>
      </div>
   );
}
