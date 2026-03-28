"use client";

import Image from "next/image";

import type { GalleryItem } from "./types";

interface GallerySlideMediaProps {
   item: GalleryItem;
}

export default function GallerySlideMedia({ item }: GallerySlideMediaProps) {
   return (
      <div className="absolute inset-0">
         <div className="relative h-full w-full">
            <Image
               key={item.id}
               src={item.mobileImageSrc}
               alt={item.imageAlt}
               fill
               priority
               sizes="(max-width: 639px) calc(100vw - 2px), 0vw"
               className="object-cover sm:hidden"
            />
            <Image
               key={`${item.id}-desktop`}
               src={item.desktopImageSrc}
               alt={item.imageAlt}
               fill
               priority
               sizes="(max-width: 639px) 0vw, calc(100vw - 2px)"
               className="hidden object-cover sm:block"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,10,6,0.08)_0%,rgba(17,10,6,0.14)_36%,rgba(17,10,6,0.46)_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.22)_0%,transparent_34%,transparent_100%)]" />
            <div
               className="absolute inset-x-0 bottom-0 h-[40%]"
               style={{
                  background:
                     "linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--gallery-accent) 18%, rgba(17,10,6,0.58)) 100%)",
               }}
            />
         </div>
      </div>
   );
}
