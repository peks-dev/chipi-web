import { createServerClient } from "@/lib/supabase/server";
import type { Destination } from "./map.types";

export async function getDestinationsForMap(): Promise<Destination[]> {
   const supabase = await createServerClient();
   const { data, error } = await supabase
      .from("destinations_map")
      .select("*")
      .order("nombre", { ascending: true });

   if (error) {
      console.error("[destinations] Error fetching map data:", error.message);
      return [];
   }

   return (data as Destination[]) ?? [];
}
