import type { DestinationType } from "@/components/map/map.types";
import type { DisplayCurrency } from "./types";

// All prices are stored in USD; these business rates convert to the
// display currency. Adding a future currency = one line here plus the
// DisplayCurrency union in types.ts.
export const EXCHANGE_RATES: Record<DisplayCurrency, number> = {
   USD: 1,
   MXN: 18,
};

export const TOUR_DESTINATION_COLORS: Record<DestinationType, string> = {
   cenote: "var(--cenote)",
   playa: "var(--playa)",
   zona_arqueologica: "var(--ruinas)",
   ciudad_colonial: "var(--colonial)",
   naturaleza: "var(--selva)",
   hacienda: "var(--hacienda)",
   museo: "var(--museo)",
   pueblo_magico: "var(--pueblo-magico)",
};

export const TOUR_DESTINATION_LABELS: Record<DestinationType, string> = {
   cenote: "Cenote",
   playa: "Playa",
   zona_arqueologica: "Zona Arqueológica",
   ciudad_colonial: "Ciudad Colonial",
   naturaleza: "Naturaleza",
   hacienda: "Hacienda",
   museo: "Museo",
   pueblo_magico: "Pueblo Mágico",
};
