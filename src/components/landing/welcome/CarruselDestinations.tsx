import { createServerClient } from "@/lib/supabase/server";
import CarruselDestinationsClient, {
   type Destination,
} from "./CarruselDestinationsClient";

function shuffleArray<T>(array: T[]): T[] {
   const shuffled = [...array];
   for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
   }
   return shuffled;
}

async function getDestinations(): Promise<Destination[]> {
   const supabase = await createServerClient();
   const { data, error } = await supabase
      .from("destinations")
      .select("id, nombre, tipo")
      .eq("activo", true)
      .order("nombre", { ascending: true });

   if (error) {
      console.error("Error fetching destinations:", error);
      return [];
   }

   return shuffleArray(data || []);
}

export default async function CarruselDestinations() {
   const destinations = await getDestinations();
   return <CarruselDestinationsClient destinations={destinations} />;
}
