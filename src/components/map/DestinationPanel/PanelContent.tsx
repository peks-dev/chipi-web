"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
   ChevronLeft,
   ChevronRight,
   MapPin,
   Clock,
   Compass,
   Sun,
   Cloud,
   CalendarCheck,
} from "lucide-react";
import type { Destination } from "../map.types";
import { TIPO_CSS_VAR, TIPO_ICONS, getTipoLabel } from "../map.constants";
import { Tag, Divider, LevelDots, StatItem } from "./panel.primitives";
import { useLocale } from "@/i18n/LocaleProvider";
import {
   translateCategory,
   translateClimate,
   translateClusterLabel,
   translateDayMoment,
   translateEnergy,
   translateRhythm,
} from "@/i18n/db";

function DestinationImageGallery({
   images,
   destinationName,
   previousLabel,
   nextLabel,
   imageIndicatorLabel,
}: {
   images: string[];
   destinationName: string;
   previousLabel: string;
   nextLabel: string;
   imageIndicatorLabel: string;
}) {
   const [activeImageIndex, setActiveImageIndex] = useState(0);
   const [loadedImages, setLoadedImages] = useState<Record<string, true>>({});
   const activeImage = images[activeImageIndex] ?? images[0] ?? null;
   const isActiveImageLoaded = activeImage
      ? Boolean(loadedImages[activeImage])
      : false;

   useEffect(() => {
      const pendingImages: HTMLImageElement[] = [];

      images.forEach((src) => {
         if (loadedImages[src]) {
            return;
         }

         const preloadImage = new window.Image();
         preloadImage.onload = () => {
            setLoadedImages((current) =>
               current[src] ? current : { ...current, [src]: true },
            );
         };
         preloadImage.src = src;
         pendingImages.push(preloadImage);
      });

      return () => {
         pendingImages.forEach((preloadImage) => {
            preloadImage.onload = null;
         });
      };
   }, [images, loadedImages]);

   if (!activeImage) {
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

   return (
      <>
         {!isActiveImageLoaded ? (
            <div className="absolute inset-0 animate-pulse bg-linear-to-br from-(--c)/15 to-(--c)/35" />
         ) : null}
         <Image
            src={activeImage}
            alt={destinationName}
            fill
            className={[
               "object-cover transition-opacity duration-200",
               isActiveImageLoaded ? "opacity-100" : "opacity-0",
            ].join(" ")}
            sizes="(max-width: 768px) 100vw, 420px"
            priority
            onLoad={() =>
               setLoadedImages((current) =>
                  current[activeImage]
                     ? current
                     : { ...current, [activeImage]: true },
               )
            }
         />

         {images.length > 1 ? (
            <>
               <button
                  type="button"
                  onClick={showPreviousImage}
                  className="absolute left-3 top-1/2 z-1 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-foreground backdrop-blur-md transition-colors"
                  style={{
                     border:
                        "1px solid color-mix(in srgb, var(--border) 52%, transparent)",
                     background:
                        "color-mix(in srgb, var(--background-top) 60%, transparent)",
                  }}
                  aria-label={previousLabel}
               >
                  <ChevronLeft className="h-4 w-4" />
               </button>
               <button
                  type="button"
                  onClick={showNextImage}
                  className="absolute right-3 top-1/2 z-1 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-foreground backdrop-blur-md transition-colors"
                  style={{
                     border:
                        "1px solid color-mix(in srgb, var(--border) 52%, transparent)",
                     background:
                        "color-mix(in srgb, var(--background-top) 60%, transparent)",
                  }}
                  aria-label={nextLabel}
               >
                  <ChevronRight className="h-4 w-4" />
               </button>
               <div
                  className="absolute right-3 top-3 z-1 rounded-full px-2.5 py-1 text-[11px] font-semibold text-foreground backdrop-blur-md"
                  style={{
                     border:
                        "1px solid color-mix(in srgb, var(--border) 52%, transparent)",
                     background:
                        "color-mix(in srgb, var(--background-top) 60%, transparent)",
                  }}
               >
                  {imageIndicatorLabel
                     .replace("{current}", String(activeImageIndex + 1))
                     .replace("{total}", String(images.length))}
               </div>
               <div
                  className="absolute bottom-3 left-1/2 z-1 flex -translate-x-1/2 items-center gap-1.5 rounded-full px-2.5 py-1 backdrop-blur-md"
                  style={{
                     border:
                        "1px solid color-mix(in srgb, var(--border) 52%, transparent)",
                     background:
                        "color-mix(in srgb, var(--background-top) 60%, transparent)",
                  }}
               >
                  {images.map((src, index) => (
                     <button
                        key={`${src}-${index}`}
                        type="button"
                        onClick={() => setActiveImageIndex(index)}
                        className={[
                           "h-1.5 rounded-full transition-all",
                           index === activeImageIndex ? "w-6" : "w-1.5",
                        ].join(" ")}
                        style={{
                           background:
                              index === activeImageIndex
                                 ? "var(--foreground)"
                                 : "color-mix(in srgb, var(--foreground) 38%, transparent)",
                        }}
                        aria-label={`Ver imagen ${index + 1} de ${images.length}`}
                     />
                  ))}
               </div>
            </>
         ) : null}
      </>
   );
}

export function PanelContent({ destination }: { destination: Destination }) {
   const { locale, dictionary } = useLocale();
   const color = TIPO_CSS_VAR[destination.tipo];
   const Icon = TIPO_ICONS[destination.tipo];
   const typeLabel = getTipoLabel(destination.tipo, locale);
   const images = useMemo(
      () => destination.image_url?.filter(Boolean) ?? [],
      [destination.image_url],
   );

   return (
      // --c declarado una sola vez aquí: todos los hijos lo heredan
      <div className="pb-6" style={{ "--c": color } as React.CSSProperties}>
         {/* ── BLOQUE 1: Identidad ── */}

         {/* Imagen — fuera del sticky, queda arriba y desaparece al hacer scroll */}
         <div className="relative w-full h-48 md:h-56 overflow-hidden">
            {images.length > 0 ? (
               <DestinationImageGallery
                  key={destination.id}
                  images={images}
                  destinationName={destination.nombre}
                  previousLabel={dictionary.mapPage.previousImage}
                  nextLabel={dictionary.mapPage.nextImage}
                  imageIndicatorLabel={dictionary.mapPage.imageIndicator}
               />
            ) : (
               <div
                  className="w-full h-full flex flex-col items-center justify-center gap-3
                       bg-linear-to-br from-(--c)/10 to-(--c)/30"
               >
                  <Icon
                     size={72}
                     strokeWidth={1}
                     className="opacity-60 text-(--c)"
                  />
                  <span className="text-xs font-medium uppercase tracking-widest opacity-40 text-(--c)">
                     {dictionary.mapPage.noImage}
                  </span>
               </div>
            )}
            <div
               className="absolute bottom-0 left-0 right-0 h-20
                     bg-linear-to-t from-background-top to-transparent"
            />
         </div>

         {/* Nombre + badges — sticky directo del div raíz para poder viajar
          por todo el alto del contenido. bg-background-top tapa el scroll detrás */}
         <div className="sticky top-0 z-10 px-5 pt-2 pb-4 space-y-2 bg-background-top">
            <div className="flex items-center gap-2 flex-wrap">
               <Tag label={typeLabel} color={color} />
               {destination.cluster_geografico && (
                  <Tag
                     label={translateClusterLabel(
                        destination.cluster_geografico,
                        locale,
                     )}
                  />
               )}
               {destination.op_requiere_reserva && (
                  <span
                     className="flex items-center gap-1.5 px-2.5 py-1 rounded-full
                         text-xs font-medium
                         bg-ruinas/10 text-ruinas border border-ruinas"
                  >
                     <CalendarCheck size={11} />
                     {dictionary.mapPage.reservationRequired}
                  </span>
               )}
            </div>
            <h2 className="text-3xl leading-tight font-serif">
               {destination.nombre}
            </h2>
         </div>

         <div className="px-5 space-y-5">
            {/* ── BLOQUE 2: Logística ── */}
            {(destination.log_distancia_merida_km ||
               destination.log_traslado_merida_min ||
               destination.log_tiempo_visita_horas ||
               destination.op_mejor_momento_dia ||
               destination.op_sensibilidad_clima) && (
               <div className="rounded-xl p-4 space-y-3 bg-surface border border-border">
                  <p className="text-xs font-semibold uppercase tracking-widest opacity-40">
                     {dictionary.mapPage.logistics}
                  </p>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                     {destination.log_distancia_merida_km && (
                        <StatItem
                           icon={<MapPin size={15} />}
                           label={dictionary.mapPage.fromMerida.replace(
                              "{value}",
                              String(destination.log_distancia_merida_km),
                           )}
                        />
                     )}
                     {destination.log_traslado_merida_min && (
                        <StatItem
                           icon={<Clock size={15} />}
                           label={dictionary.mapPage.driveTime.replace(
                              "{value}",
                              String(destination.log_traslado_merida_min),
                           )}
                        />
                     )}
                     {destination.log_tiempo_visita_horas && (
                        <StatItem
                           icon={<Compass size={15} />}
                           label={dictionary.mapPage.visitTime.replace(
                              "{value}",
                              String(destination.log_tiempo_visita_horas),
                           )}
                        />
                     )}
                     {destination.op_mejor_momento_dia && (
                        <StatItem
                           icon={<Sun size={15} />}
                           label={dictionary.mapPage.bestTime.replace(
                              "{value}",
                              translateDayMoment(
                                 destination.op_mejor_momento_dia,
                                 locale,
                              ),
                           )}
                        />
                     )}
                     {destination.op_sensibilidad_clima && (
                        <StatItem
                           icon={<Cloud size={15} />}
                           label={dictionary.mapPage.weather.replace(
                              "{value}",
                              translateClimate(
                                 destination.op_sensibilidad_clima,
                                 locale,
                              ),
                           )}
                        />
                     )}
                  </div>
               </div>
            )}

            {/* ── BLOQUE 3: Experiencia ── */}
            <div className="space-y-4">
               {destination.cur_narrativa && (
                  <>
                     <p className="text-base leading-relaxed italic opacity-80 font-serif">
                        {destination.cur_narrativa}
                     </p>
                     <Divider />
                  </>
               )}

               {(destination.exp_energia ||
                  destination.exp_ritmo_recomendado) && (
                  <>
                     <div className="space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-widest opacity-40">
                           {dictionary.mapPage.experience}
                        </p>
                        <div className="flex gap-2 flex-wrap">
                           {destination.exp_energia && (
                              <Tag
                                 label={dictionary.mapPage.energy.replace(
                                    "{value}",
                                    translateEnergy(
                                       destination.exp_energia,
                                       locale,
                                    ),
                                 )}
                                 color={color}
                              />
                           )}
                           {destination.exp_ritmo_recomendado && (
                              <Tag
                                 label={dictionary.mapPage.pace.replace(
                                    "{value}",
                                    translateRhythm(
                                       destination.exp_ritmo_recomendado,
                                       locale,
                                    ),
                                 )}
                              />
                           )}
                        </div>
                     </div>
                     <Divider />
                  </>
               )}

               {destination.exp_categorias?.length > 0 && (
                  <>
                     <div className="space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-widest opacity-40">
                           {dictionary.mapPage.categories}
                        </p>
                        <div className="flex gap-2 flex-wrap">
                           {destination.exp_categorias.map((cat) => (
                              <Tag
                                 key={cat}
                                 label={translateCategory(cat, locale)}
                                 color={color}
                              />
                           ))}
                        </div>
                     </div>
                     <Divider />
                  </>
               )}

               <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-widest opacity-40">
                     {dictionary.mapPage.levels}
                  </p>
                  <div className="space-y-3">
                     {[
                        {
                           label: "Intensidad",
                           translated: dictionary.mapPage.intensity,
                           value: destination.exp_nivel_intensidad,
                        },
                        {
                           label: "Exclusividad",
                           translated: dictionary.mapPage.exclusivity,
                           value: destination.exp_nivel_exclusividad,
                        },
                        {
                           label: "Afluencia",
                           translated: dictionary.mapPage.crowdLevel,
                           value: destination.exp_nivel_afluencia,
                        },
                     ].map(({ label, translated, value }) => (
                        <div
                           key={label}
                           className="flex items-center justify-between"
                        >
                           <span className="text-sm opacity-60">{translated}</span>
                           <LevelDots level={value} />
                        </div>
                     ))}
                  </div>
               </div>

               {destination.cur_diferencial && (
                  <>
                     <Divider />
                     <div className="space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-widest opacity-40">
                           {dictionary.mapPage.whatMakesItSpecial}
                        </p>
                        <p className="text-base leading-relaxed opacity-80">
                           {destination.cur_diferencial}
                        </p>
                     </div>
                  </>
               )}

               {destination.cur_recomendaciones_guia && (
                  <>
                     <Divider />
                     <div className="space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-widest opacity-40">
                           {dictionary.mapPage.guideTip}
                        </p>
                        <div
                           className="p-4 text-sm leading-relaxed rounded-r-xl
                             bg-(--c)/10 border-l-[3px] border-(--c)"
                        >
                           {destination.cur_recomendaciones_guia}
                        </div>
                     </div>
                  </>
               )}
            </div>
         </div>
      </div>
   );
}
