import { TOUR_DESTINATION_COLORS } from "./constants";
import type {
   TourClusterSummary,
   TourDiscoveryItem,
   TourDestination,
   TourIntensityOption,
} from "./types";
import type { Locale } from "@/i18n/config";
import {
   translateCategory,
   translateClusterLabel,
   translateDestinationType,
   translateExperience,
} from "@/i18n/db";

const INTENSITY_LABELS: Record<number, { en: string; es: string; icon: string }> = {
   1: { en: "Very relaxed", es: "Muy tranquila", icon: "🧘" },
   2: { en: "Relaxed", es: "Relajada", icon: "🚶" },
   3: { en: "Moderate", es: "Moderada", icon: "🏃" },
   4: { en: "Active", es: "Activa", icon: "⚡" },
   5: { en: "Intense", es: "Intensa", icon: "⛰️" },
};

export function getTourIntensityOptions(locale: Locale): TourIntensityOption[] {
   return Object.entries(INTENSITY_LABELS).map(([value, item]) => ({
      value: Number(value),
      label: item[locale],
      icon: item.icon,
   }));
}

export function formatCurrency(value: number, locale: Locale) {
   return new Intl.NumberFormat(locale === "es" ? "es-MX" : "en-US", {
      style: "currency",
      currency: "MXN",
      maximumFractionDigits: 0,
   }).format(value);
}

export function formatDuration(hours: number) {
   const rounded = Number.isInteger(hours) ? hours.toFixed(0) : hours.toFixed(1);
   return `${rounded} h`;
}

export function formatClusterDirection(
   direction: string | null,
   locale: Locale,
) {
   if (!direction) {
      return null;
   }

   return translateClusterLabel(direction, locale);
}

export function humanizeLabel(value: string, locale: Locale) {
   return translateCategory(value, locale);
}

export function getIntensityMeta(value: number, locale: Locale) {
   return (
      getTourIntensityOptions(locale).find((option) => option.value === value) ?? {
         value,
         label: locale === "es" ? "Variable" : "Variable",
         icon: "•",
      }
   );
}

export function getPrimaryDestination(
   tour: TourDiscoveryItem,
): TourDestination | null {
   return (
      tour.destinations.find((destination) => destination.isPrimary) ??
      tour.destinations[0] ??
      null
   );
}

export function getTourAccent(tour: TourDiscoveryItem, locale: Locale) {
   const primaryDestination = getPrimaryDestination(tour);

   if (!primaryDestination) {
      return {
         color: "var(--button)",
         label: locale === "es" ? "Experiencia" : "Experience",
         typeLabel: locale === "es" ? "Experiencia" : "Experience",
      };
   }

   return {
      color: TOUR_DESTINATION_COLORS[primaryDestination.type],
      label: primaryDestination.name,
      typeLabel: translateDestinationType(primaryDestination.type, locale),
   };
}

export function getTourClusterLabel(tour: TourDiscoveryItem, locale: Locale) {
   const firstCluster = tour.clusters[0];

   if (!firstCluster) {
      return locale === "es" ? "Ruta flexible" : "Flexible route";
   }

   return translateClusterName(firstCluster, locale);
}

export function getTourCategoryTags(tour: TourDiscoveryItem, locale: Locale) {
   const tags = new Set<string>();

   for (const destination of tour.destinations) {
      for (const category of destination.categories) {
         tags.add(humanizeLabel(category, locale));
         if (tags.size >= 4) {
            return Array.from(tags);
         }
      }
   }

   if (tags.size === 0) {
      tags.add(translateExperience(tour.dominantExperience, locale));
   }

   return Array.from(tags);
}

function translateClusterName(cluster: TourClusterSummary, locale: Locale) {
   return translateClusterLabel(cluster.id, locale);
}

export function getTourSearchText(tour: TourDiscoveryItem, locale: Locale) {
   return [
      tour.name,
      translateExperience(tour.dominantExperience, locale),
      tour.shortDescription,
      tour.shortDescriptionFallback,
      ...tour.clusters.map((cluster) => translateClusterName(cluster, locale)),
      ...tour.destinations.map((destination) => destination.name),
      ...tour.destinations.flatMap((destination) =>
         destination.categories.map((category) =>
            translateCategory(category, locale),
         ),
      ),
   ]
      .join(" ")
      .toLowerCase();
}

export function getFilterMatchScore(
   tour: TourDiscoveryItem,
   experiences: string[],
   intensities: number[],
   maxDuration: number,
   maxBudget: number,
   maxDurationBound: number,
   maxBudgetBound: number,
) {
   let score = 0;

   if (experiences.length > 0 && experiences.includes(tour.dominantExperience)) {
      score += 3;
   }

   if (intensities.length > 0 && intensities.includes(tour.intensity)) {
      score += 2;
   }

   if (maxDuration < maxDurationBound) {
      score += Math.max(0, maxDurationBound - tour.durationHours) / 4;
   }

   if (maxBudget < maxBudgetBound) {
      score += Math.max(0, maxBudgetBound - tour.basePriceMxn) / maxBudgetBound;
   }

   return score;
}
