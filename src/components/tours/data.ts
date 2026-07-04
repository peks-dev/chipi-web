import { cache } from "react";
import { createServerClient } from "@/lib/supabase/server";
import type { Locale } from "@/i18n/config";
import {
   translateClusterLabel,
   translateExperience,
   translateTourListItem,
} from "@/i18n/db";
import { getComparablePriceMxn, getTourIntensityOptions } from "./utils";
import type {
   TourClusterSummary,
   TourDestination,
   TourDiscoveryItem,
   TourFilterOption,
   TourPricingType,
   ToursDiscoveryData,
} from "./types";

interface TourRow {
   id: string;
   nombre: string;
   puede_ser_compartido: boolean;
   experiencia_dominante: string;
   intensidad_promedio: number;
   duracion_horas: number | string;
   descripcion_corta: string;
   descripcion_corta_en: string | null;
   incluye: string[] | null;
   incluye_en: string[] | null;
   no_incluye: string[] | null;
   no_incluye_en: string[] | null;
   costo_base_mxn: number | string | null;
   tipo: TourPricingType | null;
   precio_nino_usd: number | string | null;
   precios_grupo_usd: Record<string, number | string> | null;
   incluye_compartido: string[] | null;
   incluye_compartido_en: string[] | null;
   no_incluye_compartido: string[] | null;
   no_incluye_compartido_en: string[] | null;
}

interface ClusterRow {
   id: string;
   nombre: string;
   direccion_desde_merida: string | null;
   ritmo_caracteristico: string | null;
   nivel_intensidad_promedio: number | null;
   tematicas_principales: string[] | null;
}

interface DestinationRow {
   id: string;
   nombre: string;
   tipo: TourDestination["type"];
   cluster_geografico: string;
   rol_en_tour: string;
   image_url: string[] | null;
   exp_categorias: string[] | null;
}

interface DestinationMapRow {
   id: string;
   lat: number | string | null;
   lng: number | string | null;
}

interface TourDestinationRow {
   tour_id: string;
   orden_visita: number | null;
   es_principal: boolean | null;
   destinations: DestinationRow | DestinationRow[] | null;
}

function toNumber(value: number | string | null | undefined) {
   if (typeof value === "number") {
      return value;
   }

   if (typeof value === "string") {
      const parsed = Number(value);
      return Number.isFinite(parsed) ? parsed : 0;
   }

   return 0;
}

function toNullableNumber(value: number | string | null | undefined) {
   if (typeof value === "number") {
      return Number.isFinite(value) ? value : null;
   }

   if (typeof value === "string") {
      const parsed = Number(value);
      return Number.isFinite(parsed) ? parsed : null;
   }

   return null;
}

function normalizeGroupPrices(
   value: Record<string, number | string> | null,
): Record<string, number> | null {
   if (!value) {
      return null;
   }

   const entries = Object.entries(value).flatMap(([size, price]) => {
      const parsed = toNullableNumber(price);
      return parsed === null ? [] : [[size, parsed] as const];
   });

   return entries.length > 0 ? Object.fromEntries(entries) : null;
}

function localizeTourList(
   list: string[] | null,
   listEn: string[] | null,
   locale: Locale,
) {
   if (locale === "en" && listEn?.length) {
      return listEn;
   }

   return (list ?? []).map((item) => translateTourListItem(item, locale));
}

function getSingleDestination(
   value: DestinationRow | DestinationRow[] | null,
): DestinationRow | null {
   if (!value) {
      return null;
   }

   return Array.isArray(value) ? value[0] ?? null : value;
}

export const getToursDiscoveryData = cache(
   async (locale: Locale = "en"): Promise<ToursDiscoveryData> => {
      try {
         const supabase = await createServerClient();

      const [
         toursResponse,
         tourDestinationsResponse,
         clustersResponse,
         destinationsMapResponse,
      ] = await Promise.all([
         supabase
            .from("tours")
            .select(
               "id,nombre,puede_ser_compartido,experiencia_dominante,intensidad_promedio,duracion_horas,descripcion_corta,descripcion_corta_en,incluye,incluye_en,no_incluye,no_incluye_en,costo_base_mxn,tipo,precio_nino_usd,precios_grupo_usd,incluye_compartido,incluye_compartido_en,no_incluye_compartido,no_incluye_compartido_en",
            )
            .eq("activo", true)
            .order("nombre", { ascending: true }),
         supabase
            .from("tour_destinations")
            .select(
               "tour_id,orden_visita,es_principal,destinations(id,nombre,tipo,cluster_geografico,rol_en_tour,image_url,exp_categorias)",
            )
            .order("orden_visita", { ascending: true }),
         supabase
            .from("clusters")
            .select(
               "id,nombre,direccion_desde_merida,ritmo_caracteristico,nivel_intensidad_promedio,tematicas_principales",
            )
            .eq("activo", true),
         supabase
            .from("destinations_map")
            .select("id,lat,lng"),
      ]);

      if (toursResponse.error) {
         console.error(
            "[tours] Error fetching tours:",
            toursResponse.error.message,
         );
         return emptyToursDiscoveryData();
      }

      if (tourDestinationsResponse.error) {
         console.error(
            "[tours] Error fetching tour destinations:",
            tourDestinationsResponse.error.message,
         );
         return emptyToursDiscoveryData();
      }

      if (clustersResponse.error) {
         console.error(
            "[tours] Error fetching clusters:",
            clustersResponse.error.message,
         );
         return emptyToursDiscoveryData();
      }

      if (destinationsMapResponse.error) {
         console.error(
            "[tours] Error fetching destination map coordinates:",
            destinationsMapResponse.error.message,
         );
         return emptyToursDiscoveryData();
      }

         const clusterMap = new Map<string, TourClusterSummary>(
            ((clustersResponse.data ?? []) as ClusterRow[]).map((cluster) => [
               cluster.id,
               {
                  id: cluster.id,
                  name: translateClusterLabel(cluster.id, locale),
                  directionFromMerida: cluster.direccion_desde_merida,
                  rhythm: cluster.ritmo_caracteristico,
                  averageIntensity: cluster.nivel_intensidad_promedio,
                  themes: cluster.tematicas_principales ?? [],
               },
            ]),
         );

         const destinationsByTour = new Map<string, TourDestination[]>();
         const coordinatesByDestination = new Map<
            string,
            { lat: number; lng: number }
         >(
            ((destinationsMapResponse.data ?? []) as DestinationMapRow[]).flatMap(
               (destination) => {
                  const lat = toNumber(destination.lat);
                  const lng = toNumber(destination.lng);

                  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
                     return [];
                  }

                  return [[destination.id, { lat, lng }] as const];
               },
            ),
         );

         for (const row of (tourDestinationsResponse.data ?? []) as TourDestinationRow[]) {
            const destination = getSingleDestination(row.destinations);

            if (!destination) {
               continue;
            }

            const parsedDestination: TourDestination = {
               id: destination.id,
               name: destination.nombre,
               type: destination.tipo,
               clusterId: destination.cluster_geografico,
               role: destination.rol_en_tour,
               lat: coordinatesByDestination.get(destination.id)?.lat ?? null,
               lng: coordinatesByDestination.get(destination.id)?.lng ?? null,
               imageUrl: destination.image_url,
               categories: destination.exp_categorias ?? [],
               cluster: clusterMap.get(destination.cluster_geografico) ?? null,
               visitOrder: row.orden_visita ?? 0,
               isPrimary: Boolean(row.es_principal),
            };

            const current = destinationsByTour.get(row.tour_id) ?? [];
            current.push(parsedDestination);
            current.sort((left, right) => left.visitOrder - right.visitOrder);
            destinationsByTour.set(row.tour_id, current);
         }

         const tours = ((toursResponse.data ?? []) as TourRow[]).map(
            (tour): TourDiscoveryItem => {
               const destinations = destinationsByTour.get(tour.id) ?? [];
               const seenClusters = new Set<string>();
               const clusters = destinations.flatMap((destination) => {
                  if (
                     !destination.cluster ||
                     seenClusters.has(destination.cluster.id)
                  ) {
                     return [];
                  }

                  seenClusters.add(destination.cluster.id);
                  return [destination.cluster];
               });

               return {
                  id: tour.id,
                  name: tour.nombre,
                  canBeShared: tour.puede_ser_compartido,
                  dominantExperience: translateExperience(
                     tour.experiencia_dominante,
                     locale,
                  ),
                  intensity: tour.intensidad_promedio,
                  durationHours: toNumber(tour.duracion_horas),
                  shortDescription:
                     locale === "en" && tour.descripcion_corta_en
                        ? tour.descripcion_corta_en
                        : tour.descripcion_corta,
                  shortDescriptionFallback: tour.descripcion_corta,
                  pricingType: tour.tipo,
                  basePriceMxn: toNullableNumber(tour.costo_base_mxn),
                  groupPricesUsd: normalizeGroupPrices(tour.precios_grupo_usd),
                  childPriceUsd: toNullableNumber(tour.precio_nino_usd),
                  includes: localizeTourList(
                     tour.incluye,
                     tour.incluye_en,
                     locale,
                  ),
                  excludes: localizeTourList(
                     tour.no_incluye,
                     tour.no_incluye_en,
                     locale,
                  ),
                  sharedIncludes: localizeTourList(
                     tour.incluye_compartido,
                     tour.incluye_compartido_en,
                     locale,
                  ),
                  sharedExcludes: localizeTourList(
                     tour.no_incluye_compartido,
                     tour.no_incluye_compartido_en,
                     locale,
                  ),
                  destinations,
                  clusters,
               };
            },
         );

         const experienceCount = new Map<string, number>();

         for (const tour of tours) {
            experienceCount.set(
               tour.dominantExperience,
               (experienceCount.get(tour.dominantExperience) ?? 0) + 1,
            );
         }

         const experiences: TourFilterOption[] = Array.from(
            experienceCount.entries(),
         )
            .sort((left, right) => {
               if (right[1] !== left[1]) {
                  return right[1] - left[1];
               }

               return left[0].localeCompare(right[0], locale === "es" ? "es-MX" : "en-US");
            })
            .map(([value, count]) => ({
               value,
               label: value,
               count,
            }));

         const availableIntensityValues = new Set(
            tours.map((tour) => tour.intensity),
         );
         const intensityOptions = getTourIntensityOptions(locale);
         const intensities = intensityOptions.filter((option) =>
            availableIntensityValues.has(option.value),
         );

         const durationValues = tours.map((tour) => tour.durationHours);
         const budgetValues = tours.map((tour) => getComparablePriceMxn(tour));

         return {
            tours,
            experiences,
            intensities,
            bounds: {
               minDuration: Math.min(...durationValues),
               maxDuration: Math.max(...durationValues),
               minBudget: Math.min(...budgetValues),
               maxBudget: Math.max(...budgetValues),
            },
         };
      } catch (error) {
         console.error("[tours] Unexpected error fetching discovery data:", error);
         return emptyToursDiscoveryData();
      }
   },
);

export async function getTourById(tourId: string, locale: Locale = "en") {
   const data = await getToursDiscoveryData(locale);
   return data.tours.find((tour) => tour.id === tourId) ?? null;
}

function emptyToursDiscoveryData(): ToursDiscoveryData {
   return {
      tours: [],
      experiences: [],
      intensities: getTourIntensityOptions("en"),
      bounds: {
         minDuration: 0,
         maxDuration: 0,
         minBudget: 0,
         maxBudget: 0,
      },
   };
}
