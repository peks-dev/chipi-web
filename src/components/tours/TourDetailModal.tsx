"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/layout/Button";
import {
   ChevronLeft,
   ChevronRight,
   Check,
   Clock3,
   MapPin,
   Share2,
   Trees,
   Footprints,
   Users,
   X,
} from "lucide-react";
import {
   formatCurrency,
   formatDuration,
   getTourAccent,
   humanizeLabel,
} from "./utils";
import type { TourDiscoveryItem } from "./types";
import { useLocale } from "@/i18n/LocaleProvider";

const TourDestinationsMap = dynamic(
   () =>
      import("./TourDestinationsMap").then(
         (module) => module.TourDestinationsMap,
      ),
   {
      ssr: false,
      loading: () => (
         <div className="overflow-hidden rounded-[1.4rem] border border-border bg-surface">
            <div className="h-64 w-full animate-pulse bg-[linear-gradient(135deg,color-mix(in_srgb,var(--surface)_92%,white),color-mix(in_srgb,var(--surface)_70%,var(--background-top)))] md:h-72" />
         </div>
      ),
   },
);

interface TourDetailModalProps {
   tour: TourDiscoveryItem | null;
   isOpen: boolean;
   onClose: () => void;
   onShare: () => void;
   shareFeedback: string | null;
}

function IntensityDots({
   value,
   accentColor,
}: {
   value: number;
   accentColor: string;
}) {
   return (
      <div className="flex items-center gap-2">
         {Array.from({ length: 5 }).map((_, index) => (
            <span
               key={index}
               className="h-3 w-3 rounded-full"
               style={{
                  backgroundColor:
                     index < value
                        ? accentColor
                        : "color-mix(in srgb, var(--border) 75%, transparent)",
               }}
            />
         ))}
      </div>
   );
}

interface TourGalleryImage {
   src: string;
   alt: string;
   destinationName: string;
}

function TourImageGallery({
   images,
   previousLabel,
   nextLabel,
}: {
   images: TourGalleryImage[];
   previousLabel: string;
   nextLabel: string;
}) {
   const [activeImageIndex, setActiveImageIndex] = useState(0);
   const [loadedImages, setLoadedImages] = useState<Record<string, true>>({});
   const [displayedImageIndex, setDisplayedImageIndex] = useState(0);
   
   const activeImage = images[activeImageIndex] ?? images[0] ?? null;
   const displayedImage = images[displayedImageIndex] ?? images[0] ?? null;
   const isActiveImageLoaded = activeImage
      ? Boolean(loadedImages[activeImage.src])
      : false;

   // Preload only current, previous, and next images — not all at once
   useEffect(() => {
      const pendingImages: HTMLImageElement[] = [];

      // Indices to preload: prev, current, next
      const toPreload = [
         (activeImageIndex - 1 + images.length) % images.length,
         activeImageIndex,
         (activeImageIndex + 1) % images.length,
      ];

      toPreload.forEach((idx) => {
         const image = images[idx];
         if (!image || loadedImages[image.src]) {
            return;
         }

         const preloadImage = new window.Image();
         preloadImage.onload = () => {
            setLoadedImages((current) =>
               current[image.src] ? current : { ...current, [image.src]: true },
            );
         };
         preloadImage.src = image.src;
         pendingImages.push(preloadImage);
      });

      return () => {
         pendingImages.forEach((preloadImage) => {
            preloadImage.onload = null;
         });
      };
   }, [activeImageIndex, images, loadedImages]);

   // Show skeleton immediately when user changes image, then display the actual image when ready
   useEffect(() => {
      if (activeImageIndex !== displayedImageIndex) {
         // User clicked next/prev, show skeleton immediately
         // Will show the image as soon as it loads (from cache or network)
         const timer = requestAnimationFrame(() => {
            setDisplayedImageIndex(activeImageIndex);
         });
         return () => cancelAnimationFrame(timer);
      }
   }, [activeImageIndex, displayedImageIndex]);

   if (!displayedImage) {
      return null;
   }

   const showPreviousImage = () => {
      setActiveImageIndex((current) =>
         current === 0 ? images.length - 1 : current - 1,
      );
   };

   const showNextImage = () => {
      setActiveImageIndex((current) =>
         current === images.length - 1 ? 0 : current + 1,
      );
   };

   const isDisplayedImageLoaded = displayedImage
      ? Boolean(loadedImages[displayedImage.src])
      : false;

   return (
      <section className="space-y-3">
         <div className="overflow-hidden rounded-[1.6rem] bg-surface">
            <div className="relative aspect-16/10 w-full">
               {!isDisplayedImageLoaded ? (
                  <div className="absolute inset-0 animate-pulse bg-[linear-gradient(135deg,color-mix(in_srgb,var(--surface)_92%,white),color-mix(in_srgb,var(--surface)_70%,var(--background-top)))]" />
               ) : null}
               <Image
                  src={displayedImage.src}
                  alt={displayedImage.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 720px"
                  className={[
                     "object-cover transition-opacity duration-200",
                     isDisplayedImageLoaded ? "opacity-100" : "opacity-0",
                  ].join(" ")}
                  priority={displayedImageIndex === 0}
                  onLoad={() =>
                     setLoadedImages((current) =>
                        current[displayedImage.src]
                           ? current
                           : { ...current, [displayedImage.src]: true },
                     )
                  }
               />

               {images.length > 1 ? (
                  <>
                     <button
                        type="button"
                        onClick={showPreviousImage}
                        className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full text-foreground backdrop-blur-md transition-colors"
                        style={{
                           border:
                              "1px solid color-mix(in srgb, var(--border) 52%, transparent)",
                           background:
                              "color-mix(in srgb, var(--background-top) 60%, transparent)",
                        }}
                        aria-label={previousLabel}
                     >
                        <ChevronLeft className="h-5 w-5" />
                     </button>
                     <button
                        type="button"
                        onClick={showNextImage}
                        className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full text-foreground backdrop-blur-md transition-colors"
                        style={{
                           border:
                              "1px solid color-mix(in srgb, var(--border) 52%, transparent)",
                           background:
                              "color-mix(in srgb, var(--background-top) 60%, transparent)",
                        }}
                        aria-label={nextLabel}
                     >
                        <ChevronRight className="h-5 w-5" />
                     </button>
                  </>
               ) : null}

               <div className="absolute right-4 top-4">
                  <p
                     className="shrink-0 rounded-full px-3 py-1 text-xs font-semibold text-foreground backdrop-blur-md"
                     style={{
                        border:
                           "1px solid color-mix(in srgb, var(--border) 52%, transparent)",
                        background:
                           "color-mix(in srgb, var(--background-top) 60%, transparent)",
                     }}
                  >
                     {displayedImageIndex + 1}/{images.length}
                  </p>
               </div>
            </div>
         </div>
      </section>
   );
}

export function TourDetailModal({
   tour,
   isOpen,
   onClose,
   onShare,
   shareFeedback,
}: TourDetailModalProps) {
   const { locale, dictionary } = useLocale();
   const galleryImages = useMemo<TourGalleryImage[]>(() => {
      if (!tour) {
         return [];
      }

      return tour.destinations.flatMap((destination) =>
         (destination.imageUrl ?? []).filter(Boolean).map((src, index) => ({
            src,
            alt: `${destination.name} ${index + 1}`,
            destinationName: destination.name,
         })),
      );
   }, [tour]);

   if (!tour) {
      return null;
   }

   const accent = getTourAccent(tour, locale);
   const primaryCluster = tour.clusters[0];

   return (
      <div
         className={[
            "fixed inset-0 z-60 flex items-end justify-center bg-black/55 p-0 backdrop-blur-sm transition-opacity md:items-center md:p-6",
            isOpen
               ? "pointer-events-auto opacity-100"
               : "pointer-events-none opacity-0",
         ].join(" ")}
         onClick={onClose}
         aria-hidden={isOpen ? "false" : "true"}
      >
         <div
            role="dialog"
            aria-modal="true"
            aria-label={tour.name}
            onClick={(event) => event.stopPropagation()}
            className={[
               "flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[1.75rem] bg-background shadow-[0_30px_80px_rgba(58,30,12,0.24)] transition-transform md:max-h-[92dvh] md:rounded-4xl",
               isOpen
                  ? "translate-y-0 md:scale-100"
                  : "translate-y-full md:translate-y-0 md:scale-[0.98]",
            ].join(" ")}
         >
            <header
               className="relative border-b border-border px-6 pb-6 pt-7 md:px-8"
               style={{
                  background: `linear-gradient(135deg, color-mix(in srgb, ${accent.color} 22%, var(--background-top)), var(--background-top))`,
               }}
            >
               <button
                  type="button"
                  onClick={onClose}
                  className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full border border-border bg-background/70 text-foreground/55 backdrop-blur transition-colors hover:bg-surface hover:text-foreground"
                  aria-label={dictionary.toursPage.detail.close}
               >
                  <X className="h-4 w-4" />
               </button>

               <div className="max-w-3xl space-y-3 md:space-y-4">
                  <div className="flex flex-wrap gap-3">
                     <span
                        className="rounded-full border px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em]"
                        style={{
                           borderColor: accent.color,
                           color: accent.color,
                           backgroundColor:
                              "color-mix(in srgb, var(--background) 78%, transparent)",
                        }}
                     >
                        {accent.typeLabel}
                     </span>
                  </div>

                  <div>
                     <h4 className="mt-2 text-balance pr-10 text-3xl leading-none sm:text-4xl">
                        {tour.name}
                     </h4>
                  </div>
               </div>
            </header>

            <div className="scrollbar-hidden flex flex-1 flex-col gap-5 overflow-y-auto px-5 py-5 sm:px-6 md:px-8 md:py-7">
               <section className="flex flex-col gap-3">
                  <div className="">
                     <h5
                        className="mb-3 font-sans text-xs font-bold uppercase tracking-[0.24em] text-foreground/45"
                        style={{ fontFamily: "var(--font-sans)" }}
                     >
                        {dictionary.toursPage.detail.dominantExperience}
                     </h5>
                     <p className="text-xl leading-tight sm:text-2xl">
                        {tour.dominantExperience}
                     </p>
                  </div>
                  {primaryCluster.themes.length > 0 ? (
                     <div className="flex flex-wrap gap-2 pt-1">
                        {primaryCluster.themes.map((theme) => (
                           <span
                              key={theme}
                              className="rounded-full border border-border px-3 py-1 text-xs"
                           >
                              {humanizeLabel(theme, locale)}
                           </span>
                        ))}
                     </div>
                  ) : null}

                  <p className="max-w-2xl text-base leading-7 text-foreground/72">
                     {tour.shortDescription}
                  </p>

                  {tour.canBeShared ? (
                     <p className="inline-flex max-w-fit items-center gap-2 rounded-full border border-border/70 bg-surface/80 px-3 py-1.5 text-sm text-foreground/64">
                        <Users className="h-4 w-4 shrink-0 text-foreground/54" />
                        {dictionary.toursPage.detail.sharedOptionDescription}
                     </p>
                  ) : null}
               </section>

               {galleryImages.length > 0 ? (
                  <TourImageGallery
                     key={tour.id}
                     images={galleryImages}
                     previousLabel={dictionary.toursPage.detail.previousImage}
                     nextLabel={dictionary.toursPage.detail.nextImage}
                  />
               ) : null}

               <section className="grid grid-cols-3 gap-2 sm:gap-4">
                  <div className="rounded-[1.25rem] flex flex-col justify-between gap-2 items-center bg-surface p-2">
                     <Clock3 className="h-6 w-6 text-foreground/45" />
                     <p className="text-lg font-semibold sm:text-2xl">
                        {formatDuration(tour.durationHours)}
                     </p>
                     <p className="text-center text-xs text-foreground/58 sm:text-sm">
                        {dictionary.toursPage.detail.estimatedDuration}
                     </p>
                  </div>

                  <div className="rounded-[1.25rem] flex flex-col justify-between gap-2 items-center bg-surface p-2">
                     <Footprints className="h-6 w-6 text-foreground/45" />
                     <IntensityDots
                        value={tour.intensity}
                        accentColor={accent.color}
                     />
                     <p className="text-center text-xs text-foreground/58 sm:text-sm">
                        {dictionary.toursPage.detail.physicalIntensity}
                     </p>
                  </div>

                  <div className="rounded-[1.25rem] flex flex-col justify-between gap-2 items-center bg-surface p-2">
                     <Trees className="h-6 w-6 text-foreground/45" />
                     <p className="text-lg font-semibold sm:text-xl">
                        {tour.destinations.length}
                     </p>
                     <p className="text-center text-xs text-foreground/58 sm:text-sm">
                        {dictionary.toursPage.detail.destinations}
                     </p>
                  </div>
               </section>
               <section>
                  <h5
                     className="mb-3 font-sans text-xs font-bold uppercase tracking-[0.24em] text-foreground/45"
                     style={{ fontFamily: "var(--font-sans)" }}
                  >
                     {dictionary.toursPage.detail.destinationsToVisit}
                  </h5>
                  <div className="flex items-start gap-3">
                     <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-foreground/45" />
                     <div>
                        <p className="font-medium text-foreground/76">
                           {primaryCluster.name}
                        </p>
                     </div>
                  </div>

                  <div className="mt-4">
                     <TourDestinationsMap
                        destinations={tour.destinations}
                        isVisible={isOpen}
                     />
                  </div>
               </section>
               <div className="grid gap-6 md:grid-cols-2 md:gap-10">
                  <section className="min-w-0">
                     <h5
                        className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.24em] text-foreground/45"
                        style={{ fontFamily: "var(--font-sans)" }}
                     >
                        {dictionary.toursPage.detail.includes}
                     </h5>
                     <div className="grid gap-2">
                        {tour.includes.map((item) => (
                           <div
                              key={item}
                              className="flex items-start gap-2 text-sm"
                           >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-button" />
                              <span>{item}</span>
                           </div>
                        ))}
                     </div>
                  </section>

                  {tour.excludes.length > 0 ? (
                     <section className="min-w-0">
                        <h5
                           className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.24em] text-foreground/45"
                           style={{ fontFamily: "var(--font-sans)" }}
                        >
                           {dictionary.toursPage.detail.excludes}
                        </h5>
                        <div className="grid gap-2">
                           {tour.excludes.map((item) => (
                              <div
                                 key={item}
                                 className="flex items-start gap-2 text-sm text-foreground/50"
                              >
                                 <X className="mt-0.5 h-4 w-4 shrink-0 text-foreground/45" />
                                 <span>{item}</span>
                              </div>
                           ))}
                        </div>
                     </section>
                  ) : null}
               </div>
            </div>

            <div className="relative flex items-center justify-between gap-3 border-t border-border bg-background-top px-5 py-4 sm:px-6 md:px-8">
               {shareFeedback ? (
                  <p className="absolute -top-10 right-5 rounded-full border border-border bg-background-top px-3 py-1 text-xs font-medium text-button shadow-sm sm:right-6 md:right-8">
                     {shareFeedback}
                  </p>
               ) : null}
               <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-foreground/45">
                     <span className="sm:hidden">
                        {dictionary.toursPage.detail.price}
                     </span>
                     <span className="hidden sm:inline">
                        {dictionary.toursPage.detail.basePrice}
                     </span>
                  </p>
                  <p className="mt-1 text-3xl font-semibold">
                     {formatCurrency(tour.basePriceMxn, locale)}
                  </p>
               </div>

               <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                  <Button
                     variant="ghost"
                     onClick={onShare}
                     className="w-auto rounded-full border-0 bg-transparent p-2 text-foreground/72 shadow-none transition-colors hover:bg-surface hover:text-foreground"
                     aria-label={dictionary.toursPage.detail.shareTour}
                  >
                     <Share2 className="h-5 w-5" />
                  </Button>
                  <Link href="/travel-designer" className="shrink-0">
                     <Button className="w-auto px-3 sm:px-4">
                        <span className="sm:hidden">
                           {dictionary.toursPage.detail.designShort}
                        </span>
                        <span className="hidden sm:inline">
                           {dictionary.toursPage.detail.designFromTour}
                        </span>
                     </Button>
                  </Link>
               </div>
            </div>
         </div>
      </div>
   );
}
