import { createServerClient } from "@/lib/supabase/server";
import type { Locale } from "@/i18n/config";
import type { Destination } from "./map.types";

interface DestinationMapRow extends Destination {
   cur_narrativa_en?: string | null;
   cur_diferencial_en?: string | null;
   cur_recomendaciones_guia_en?: string | null;
}

export async function getDestinationsForMap(
   locale: Locale = "en",
): Promise<Destination[]> {
   const supabase = await createServerClient();
   const { data, error } = await supabase
      .from("destinations_map")
      .select("*")
      .order("nombre", { ascending: true });

   if (error) {
      console.error("[destinations] Error fetching map data:", error.message);
      return [];
   }

   return ((data as DestinationMapRow[]) ?? []).map((destination) => ({
      ...destination,
      cur_narrativa:
         locale === "en" && destination.cur_narrativa_en
            ? destination.cur_narrativa_en
            : destination.cur_narrativa,
      cur_diferencial:
         locale === "en" && destination.cur_diferencial_en
            ? destination.cur_diferencial_en
            : destination.cur_diferencial,
      cur_recomendaciones_guia:
         locale === "en" && destination.cur_recomendaciones_guia_en
            ? destination.cur_recomendaciones_guia_en
            : destination.cur_recomendaciones_guia,
   }));
}
