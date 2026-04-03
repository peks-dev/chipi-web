import {
   TOUR_DESTINATION_COLORS,
   TOUR_DESTINATION_LABELS,
} from "./constants";
import type {
   TourDiscoveryItem,
   TourDestination,
   TourIntensityOption,
} from "./types";

export const TOUR_INTENSITY_OPTIONS: TourIntensityOption[] = [
   { value: 1, label: "Muy tranquila", icon: "🧘" },
   { value: 2, label: "Relajada", icon: "🚶" },
   { value: 3, label: "Moderada", icon: "🏃" },
   { value: 4, label: "Activa", icon: "⚡" },
   { value: 5, label: "Intensa", icon: "⛰️" },
];

const moneyFormatter = new Intl.NumberFormat("es-MX", {
   style: "currency",
   currency: "MXN",
   maximumFractionDigits: 0,
});

export function formatCurrency(value: number) {
   return moneyFormatter.format(value);
}

export function formatDuration(hours: number) {
   const rounded = Number.isInteger(hours) ? hours.toFixed(0) : hours.toFixed(1);
   return `${rounded} h`;
}

export function formatClusterDirection(direction: string | null) {
   if (!direction) {
      return null;
   }

   return direction.replace(/_/g, " ");
}

export function humanizeLabel(value: string) {
   return value.replace(/_/g, " ");
}

export function getIntensityMeta(value: number) {
   return (
      TOUR_INTENSITY_OPTIONS.find((option) => option.value === value) ?? {
         value,
         label: "Variable",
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

export function getTourAccent(tour: TourDiscoveryItem) {
   const primaryDestination = getPrimaryDestination(tour);

   if (!primaryDestination) {
      return {
         color: "var(--button)",
         label: "Experiencia",
         typeLabel: "Experiencia",
      };
   }

   return {
      color: TOUR_DESTINATION_COLORS[primaryDestination.type],
      label: primaryDestination.name,
      typeLabel: TOUR_DESTINATION_LABELS[primaryDestination.type],
   };
}

export function getTourClusterLabel(tour: TourDiscoveryItem) {
   const firstCluster = tour.clusters[0];

   if (!firstCluster) {
      return "Ruta flexible";
   }

   return firstCluster.name;
}

export function getTourCategoryTags(tour: TourDiscoveryItem) {
   const tags = new Set<string>();

   for (const destination of tour.destinations) {
      for (const category of destination.categories) {
         tags.add(humanizeLabel(category));
         if (tags.size >= 4) {
            return Array.from(tags);
         }
      }
   }

   if (tags.size === 0) {
      tags.add(tour.dominantExperience);
   }

   return Array.from(tags);
}

export function getTourSearchText(tour: TourDiscoveryItem) {
   return [
      tour.name,
      tour.dominantExperience,
      tour.shortDescription,
      ...tour.clusters.map((cluster) => cluster.name),
      ...tour.destinations.map((destination) => destination.name),
      ...tour.destinations.flatMap((destination) => destination.categories),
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
