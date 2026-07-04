"use client";

import { Clock, MapPin, Route } from "lucide-react";

export interface ItineraryStopProps {
   nombre: string;
   tipo?: string;
   descripcion: string;
   duracion?: string;
   rol?: "principal" | "complemento";
}

const coherenceStyles: Record<string, string> = {
   light: "border-cenote/30 bg-cenote/10 text-cenote",
   ideal: "border-selva/30 bg-selva/10 text-selva",
   long: "border-amber-500/30 bg-amber-500/10 text-amber-600",
   too_long: "border-red-500/30 bg-red-500/10 text-red-600",
};

const coherenceLabels: Record<string, string> = {
   light: "Día ligero",
   ideal: "Ritmo ideal",
   long: "Día largo pero viable",
   too_long: "Demasiado largo",
};

export function ItineraryStopUI({
   nombre,
   tipo,
   descripcion,
   duracion,
   rol = "complemento",
}: ItineraryStopProps) {
   const isPrincipal = rol === "principal";

   return (
      <article className="relative rounded-2xl border border-border bg-background-top p-4">
         <div className="flex gap-3">
            <div
               className={[
                  "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-sm font-semibold",
                  isPrincipal
                     ? "border-button bg-button text-background"
                     : "border-border bg-surface text-foreground/55",
               ].join(" ")}
               aria-hidden="true"
            >
               <MapPin className="h-4 w-4" />
            </div>

            <div className="min-w-0 flex-1">
               <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-serif text-lg font-semibold leading-tight text-foreground">
                     {nombre}
                  </h3>
                  <span className="rounded-full border border-border bg-surface px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground/55">
                     {isPrincipal ? "Principal" : "Complemento"}
                  </span>
               </div>

               {tipo && (
                  <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-foreground/40">
                     {tipo}
                  </p>
               )}

               <p className="mt-2 text-sm leading-6 text-foreground/68">
                  {descripcion}
               </p>

               {duracion && (
                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-foreground/50">
                     <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                     {duracion}
                  </p>
               )}
            </div>
         </div>
      </article>
   );
}

interface ItineraryPreviewProps {
   titulo: string;
   resumen: string;
   duracionTotal: string;
   coherencia: "light" | "ideal" | "long" | "too_long";
   evaluacion: string;
   stops: ItineraryStopProps[];
}

export function ItineraryPreviewUI({
   titulo,
   resumen,
   duracionTotal,
   coherencia,
   evaluacion,
   stops,
}: ItineraryPreviewProps) {
   const coherenceClass = coherenceStyles[coherencia] ?? coherenceStyles.ideal;
   const coherenceLabel = coherenceLabels[coherencia] ?? coherenceLabels.ideal;

   return (
      <section className="overflow-hidden rounded-[1.5rem] border border-border bg-background-top">
         <div className="border-b border-border/70 bg-surface/45 px-4 py-4 sm:px-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
               <div className="min-w-0">
                  <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground/45">
                     <Route className="h-3.5 w-3.5" aria-hidden="true" />
                     Vista previa del itinerario
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-semibold leading-tight text-foreground">
                     {titulo}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-foreground/65">
                     {resumen}
                  </p>
               </div>

               <div className="flex shrink-0 flex-row gap-2 sm:flex-col sm:items-end">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground/65">
                     <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                     {duracionTotal}
                  </span>
                  <span
                     className={`inline-flex rounded-full border px-3 py-1.5 text-xs font-medium ${coherenceClass}`}
                  >
                     {coherenceLabel}
                  </span>
               </div>
            </div>
         </div>

         <div className="space-y-3 p-4 sm:p-5">
            {stops.map((stop, index) => (
               <div key={`${stop.nombre}-${index}`} className="relative">
                  {index > 0 && (
                     <div
                        className="absolute -top-3 left-[1.85rem] h-3 border-l border-dashed border-border"
                        aria-hidden="true"
                     />
                  )}
                  <ItineraryStopUI {...stop} />
               </div>
            ))}
         </div>

         <div className="border-t border-border/70 px-4 py-4 sm:px-5">
            <p className="text-sm leading-6 text-foreground/70">{evaluacion}</p>
         </div>
      </section>
   );
}
