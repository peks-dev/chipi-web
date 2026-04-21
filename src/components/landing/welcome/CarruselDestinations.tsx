import { createServerClient } from "@/lib/supabase/server";
import CarruselDestinationsClient, {
   type Destination,
} from "./CarruselDestinationsClient";

/** Hash a string to a numeric seed (deterministic) */
function hashStringToNumber(str: string): number {
   let hash = 0;
   for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash;
   }
   return Math.abs(hash);
}

/** Mulberry32 — fast seeded PRNG */
function createSeededRandom(seed: number) {
   return function () {
      let t = (seed += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
   };
}

/** Fisher-Yates shuffle with deterministic output per seed */
function seededShuffle<T>(array: T[], seed: number): T[] {
   const shuffled = [...array];
   const random = createSeededRandom(seed);
   for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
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
      .order("nombre", { ascending: true })
      .limit(30);

   if (error) {
      console.error("Error fetching destinations:", error);
      return [];
   }

   return data || [];
}

export default async function CarruselDestinations() {
   const destinations = await getDestinations();

   // Seeded shuffle — same date = same order on server and client
   const today = new Date().toISOString().split("T")[0];
   const seed = hashStringToNumber(today);
   const shuffled = seededShuffle(destinations, seed);

   return <CarruselDestinationsClient destinations={shuffled} />;
}
