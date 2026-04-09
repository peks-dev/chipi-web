import type { Metadata } from "next";
import { getDestinationsForMap } from "@/components/map/destinations";
import { MapWrapper } from "@/components/map/MapWrapper";
import "@/components/map/map.css";
import { getRequestLocale } from "@/i18n/server";

// Esta página es estática — los datos de destinos no cambian frecuentemente
export const revalidate = 3600; // revalidar cada hora

export const metadata: Metadata = {
   title: "Mapa | chipi chipi",
   description:
      "Explora visualmente los destinos de la Península de Yucatán — cenotes, playas, zonas arqueológicas y más.",
};

export default async function MapaPage() {
   const locale = await getRequestLocale();
   const destinations = await getDestinationsForMap(locale);

   return (
      <section className="w-full overflow-hidden h-screen">
         <MapWrapper destinations={destinations} />
      </section>
   );
}
