import Image from "next/image";
import {
   MapPin,
   Clock,
   Compass,
   Sun,
   Cloud,
   CalendarCheck,
} from "lucide-react";
import type { Destination } from "../map.types";
import { TIPO_CSS_VAR, TIPO_ICONS, TIPO_LABELS } from "../map.constants";
import { Tag, Divider, LevelDots, StatItem } from "./panel.primitives";

export function PanelContent({ destination }: { destination: Destination }) {
   const color = TIPO_CSS_VAR[destination.tipo];
   const Icon = TIPO_ICONS[destination.tipo];
   const typeLabel = TIPO_LABELS[destination.tipo];

   return (
      // --c declarado una sola vez aquí: todos los hijos lo heredan
      <div className="pb-6" style={{ "--c": color } as React.CSSProperties}>
         {/* ── BLOQUE 1: Identidad ── */}

         {/* Imagen — fuera del sticky, queda arriba y desaparece al hacer scroll */}
         <div className="relative w-full h-48 md:h-56 overflow-hidden">
            {destination.image_url ? (
               <Image
                  src={destination.image_url}
                  alt={destination.nombre}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 420px"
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
                     sin imagen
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
                     label={destination.cluster_geografico.replace(/_/g, " ")}
                  />
               )}
               {destination.op_requiere_reserva && (
                  <span
                     className="flex items-center gap-1.5 px-2.5 py-1 rounded-full
                         text-xs font-medium
                         bg-ruinas/10 text-ruinas border border-ruinas"
                  >
                     <CalendarCheck size={11} />
                     Requiere reserva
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
                     Logística
                  </p>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                     {destination.log_distancia_merida_km && (
                        <StatItem
                           icon={<MapPin size={15} />}
                           label={`${destination.log_distancia_merida_km} km de Mérida`}
                        />
                     )}
                     {destination.log_traslado_merida_min && (
                        <StatItem
                           icon={<Clock size={15} />}
                           label={`~${destination.log_traslado_merida_min} min en auto`}
                        />
                     )}
                     {destination.log_tiempo_visita_horas && (
                        <StatItem
                           icon={<Compass size={15} />}
                           label={`${destination.log_tiempo_visita_horas} h de visita`}
                        />
                     )}
                     {destination.op_mejor_momento_dia && (
                        <StatItem
                           icon={<Sun size={15} />}
                           label={`Mejor: ${destination.op_mejor_momento_dia}`}
                        />
                     )}
                     {destination.op_sensibilidad_clima && (
                        <StatItem
                           icon={<Cloud size={15} />}
                           label={`Clima: ${destination.op_sensibilidad_clima}`}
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
                           Experiencia
                        </p>
                        <div className="flex gap-2 flex-wrap">
                           {destination.exp_energia && (
                              <Tag
                                 label={`energía ${destination.exp_energia}`}
                                 color={color}
                              />
                           )}
                           {destination.exp_ritmo_recomendado && (
                              <Tag
                                 label={`ritmo ${destination.exp_ritmo_recomendado}`}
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
                           Categorías
                        </p>
                        <div className="flex gap-2 flex-wrap">
                           {destination.exp_categorias.map((cat) => (
                              <Tag
                                 key={cat}
                                 label={cat.replace(/_/g, " ")}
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
                     Niveles
                  </p>
                  <div className="space-y-3">
                     {[
                        {
                           label: "Intensidad",
                           value: destination.exp_nivel_intensidad,
                        },
                        {
                           label: "Exclusividad",
                           value: destination.exp_nivel_exclusividad,
                        },
                        {
                           label: "Afluencia",
                           value: destination.exp_nivel_afluencia,
                        },
                     ].map(({ label, value }) => (
                        <div
                           key={label}
                           className="flex items-center justify-between"
                        >
                           <span className="text-sm opacity-60">{label}</span>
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
                           Lo que lo hace especial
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
                           Tip del guía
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
