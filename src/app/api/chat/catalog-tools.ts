import { tool } from "ai";
import { z } from "zod";
import type { createServerClient } from "@/lib/supabase/server";
import { describeError } from "@/lib/observability/describe-error";

type SupabaseClient = Awaited<ReturnType<typeof createServerClient>>;
type Row = Record<string, unknown>;

const QUERY_TIMEOUT_MS = 10_000;
// El asistente nunca debe ver costos ni precios
const PRICE_COLUMN = /cost|preci|price/i;

function toPublicRow(row: Row): Row {
   return Object.fromEntries(
      Object.entries(row).filter(
         ([column, value]) => value !== null && !PRICE_COLUMN.test(column),
      ),
   );
}

function logQueryError(table: string, error: unknown) {
   console.error(
      `[travel-designer] Supabase query failed (${table})`,
      describeError(error),
   );
}

/**
 * Consultas de solo lectura que el asistente puede hacer. Usan la misma clave
 * pública que el catálogo de la web, así que solo ven lo que ya es público.
 */
export function createCatalogTools(supabase: SupabaseClient) {
   return {
      list_destinations: tool({
         description:
            "Returns every destination available for custom tours (role, cluster, travel times, compatibility, narrative, images) and the geographic clusters. Takes no filters: choose from the returned rows.",
         inputSchema: z.object({}),
         execute: async () => {
            const signal = AbortSignal.timeout(QUERY_TIMEOUT_MS);
            const [destinations, clusters] = await Promise.all([
               supabase
                  .from("destinations_map")
                  .select("*")
                  .order("exp_nivel_intensidad", { ascending: true })
                  .abortSignal(signal),
               supabase
                  .from("clusters")
                  .select("*")
                  .eq("activo", true)
                  .abortSignal(signal),
            ]);

            if (destinations.error) {
               logQueryError("destinations_map", destinations.error);
               throw new Error("The destination catalog is unavailable");
            }

            // Sin los clusters aún se puede recomendar: cada destino trae el suyo
            if (clusters.error) logQueryError("clusters", clusters.error);

            return {
               destinations: (destinations.data as Row[]).map(toPublicRow),
               clusters: ((clusters.data ?? []) as Row[]).map(toPublicRow),
            };
         },
      }),
      list_reference_tours: tool({
         description:
            "Returns the pre-designed reference tours with their destinations in visit order. Use it only to check whether the traveler's custom combination matches one.",
         inputSchema: z.object({}),
         execute: async () => {
            const signal = AbortSignal.timeout(QUERY_TIMEOUT_MS);
            const [tours, stops] = await Promise.all([
               supabase
                  .from("tours")
                  .select(
                     "id,nombre,experiencia_dominante,intensidad_promedio,duracion_horas,descripcion_corta",
                  )
                  .eq("activo", true)
                  .abortSignal(signal),
               supabase
                  .from("tour_destinations")
                  .select("tour_id,orden_visita,es_principal,destinations(id,nombre)")
                  .order("orden_visita", { ascending: true })
                  .abortSignal(signal),
            ]);

            const error = tours.error ?? stops.error;
            if (error) {
               logQueryError("tours", error);
               throw new Error("The reference tours are unavailable");
            }

            return (tours.data as Row[]).map((tour) => ({
               ...tour,
               destinos: (stops.data as Row[])
                  .filter((stop) => stop.tour_id === tour.id)
                  .map(({ es_principal, destinations }) => ({
                     es_principal,
                     destino: destinations,
                  })),
            }));
         },
      }),
   };
}
