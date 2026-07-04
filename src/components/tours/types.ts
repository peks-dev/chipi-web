import type { DestinationType } from "@/components/map/map.types";

export interface TourClusterSummary {
   id: string;
   name: string;
   directionFromMerida: string | null;
   rhythm: string | null;
   averageIntensity: number | null;
   themes: string[];
}

export interface TourDestination {
   id: string;
   name: string;
   type: DestinationType;
   clusterId: string;
   role: string;
   lat: number | null;
   lng: number | null;
   imageUrl: string[] | null;
   categories: string[];
   cluster: TourClusterSummary | null;
   visitOrder: number;
   isPrimary: boolean;
}

export type TourPricingType = "compartido" | "privado" | "ambos";

export type DisplayCurrency = "USD" | "MXN";

export interface TourDiscoveryItem {
   id: string;
   name: string;
   canBeShared: boolean;
   dominantExperience: string;
   intensity: number;
   durationHours: number;
   shortDescription: string;
   shortDescriptionFallback: string;
   pricingType: TourPricingType | null;
   basePriceUsd: number | null;
   groupPricesUsd: Record<string, number> | null;
   childPriceUsd: number | null;
   includes: string[];
   excludes: string[];
   sharedIncludes: string[];
   sharedExcludes: string[];
   destinations: TourDestination[];
   clusters: TourClusterSummary[];
}

export interface TourFilterOption {
   value: string;
   label: string;
   count?: number;
}

export interface TourIntensityOption {
   value: number;
   label: string;
   icon: string;
}

export interface ToursDiscoveryData {
   tours: TourDiscoveryItem[];
   experiences: TourFilterOption[];
   intensities: TourIntensityOption[];
   bounds: {
      minDuration: number;
      maxDuration: number;
      minBudget: number;
      maxBudget: number;
   };
}
