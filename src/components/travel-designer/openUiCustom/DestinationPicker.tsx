"use client";

import Image from "next/image";

const ALLOWED_IMAGE_HOSTS = new Set(["ysblymllrnrritjkfrvd.supabase.co"]);
const SAFE_IMAGE_PATH_PATTERN = /\.(avif|gif|jpe?g|png|webp)$/i;

function getSafeImageUrl(src?: string) {
   if (!src) return null;

   try {
      const url = new URL(src);

      if (url.protocol !== "https:") return null;
      if (!ALLOWED_IMAGE_HOSTS.has(url.hostname)) return null;
      if (!SAFE_IMAGE_PATH_PATTERN.test(url.pathname)) return null;

      return url.toString();
   } catch {
      return null;
   }
}

export interface DestinationCardProps {
   nombre: string;
   tipo: string;
   region: string;
   ritmo: string;
   duracion: string;
   narrativa: string;
   diferencial: string;
   imagen?: string;
   accion?: string;
   onSelect?: (accion: string) => void;
}

// Componente React puro — usado por DestinationCard (defineComponent) en destination-library.ts
export function DestinationCardUI({
   nombre,
   tipo,
   region,
   ritmo,
   duracion,
   narrativa,
   diferencial,
   imagen,
   accion,
   onSelect,
}: DestinationCardProps) {
   const handleSelect = () => {
      onSelect?.(accion ?? `Quiero ir a ${nombre}`);
   };
   const safeImageUrl = getSafeImageUrl(imagen);

   return (
      <button
         type="button"
         onClick={handleSelect}
         className="group flex h-full w-full flex-col overflow-hidden rounded-[1.25rem] border border-border bg-background-top text-left transition-transform duration-200 hover:-translate-y-1 hover:border-button hover:shadow-[0_24px_50px_rgba(58,30,12,0.12)]"
      >
         {/* Imagen */}
         <div className="relative aspect-[16/10] overflow-hidden bg-surface">
            {safeImageUrl ? (
               <Image
                  src={safeImageUrl}
                  alt={nombre}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
               />
            ) : (
               <div className="flex h-full items-center justify-center bg-surface">
                  <span className="text-4xl font-semibold text-foreground/20 font-serif">
                     {nombre[0]}
                  </span>
               </div>
            )}
            {/* Badge de tipo */}
            <div className="absolute left-3 top-3">
               <span className="rounded-full border border-border bg-background/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-foreground/80 backdrop-blur-sm">
                  {tipo}
               </span>
            </div>
         </div>

         {/* Contenido */}
         <div className="flex flex-1 flex-col gap-2.5 p-4">
            {/* Región + Nombre */}
            <div>
               <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-foreground/40">
                  {region}
               </p>
               <h3 className="mt-1 text-lg font-semibold leading-tight text-foreground font-serif">
                  {nombre}
               </h3>
            </div>

            {/* Narrativa */}
            <p className="text-sm leading-5 text-foreground/65">{narrativa}</p>

            {/* Diferencial */}
            <div className="rounded-lg border border-border/50 bg-surface px-3 py-2">
               <p className="text-xs text-foreground/50">
                  <span className="font-medium text-foreground/70">
                     Por qué este:{" "}
                  </span>
                  {diferencial}
               </p>
            </div>

            {/* Metadatos + botón */}
            <div className="mt-auto flex items-center justify-between gap-2 pt-2">
               <div className="flex items-center gap-3 text-[11px] text-foreground/45">
                  <span className="flex items-center gap-1">
                     <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                     >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                     </svg>
                     {duracion}
                  </span>
                  <span className="flex items-center gap-1">
                     <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                     >
                        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                     </svg>
                     {ritmo}
                  </span>
               </div>
               <span className="inline-flex items-center gap-1 rounded-md bg-button px-3 py-1.5 text-xs font-medium text-background transition-colors group-hover:bg-button/90">
                  Elegir
               </span>
            </div>
         </div>
      </button>
   );
}
