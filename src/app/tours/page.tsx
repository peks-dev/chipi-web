import type { Metadata } from "next";
import { getTourById, getToursDiscoveryData } from "@/components/tours/data";
import { ToursDiscovery } from "@/components/tours/ToursDiscovery";
import { getRequestLocale } from "@/i18n/server";

export const revalidate = 300;

const DEFAULT_METADATA = {
   title: "Tours",
   description:
      "Catálogo dinámico de tours de chipi-chipi con filtros por experiencia, intensidad, duración y presupuesto.",
   openGraph: {
      title: "Tours | chipi-chipi",
      description:
         "Catálogo dinámico de tours de chipi-chipi con filtros por experiencia, intensidad, duración y presupuesto.",
      type: "website",
      images: [{ url: "/seo/tours.png", width: 1200, height: 630, alt: "chipi-chipi - Tours" }],
   },
   twitter: {
      card: "summary_large_image",
      title: "Tours | chipi-chipi",
      description:
         "Catálogo dinámico de tours de chipi-chipi con filtros por experiencia, intensidad, duración y presupuesto.",
      images: ["/seo/tours.png"],
   },
};

function getSearchParamValue(
   value: string | string[] | undefined,
): string | null {
   if (Array.isArray(value)) {
      return value[0] ?? null;
   }

   return value ?? null;
}

export async function generateMetadata({
   searchParams,
}: {
   searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}): Promise<Metadata> {
   const locale = await getRequestLocale();
   const params = await searchParams;
   const requestedTourId = getSearchParamValue(params.tour);

   if (!requestedTourId) {
      return DEFAULT_METADATA;
   }

   const tour = await getTourById(requestedTourId, locale);

   if (!tour) {
      return DEFAULT_METADATA;
   }

   const primaryDestination =
      tour.destinations.find((destination) => destination.isPrimary) ??
      tour.destinations[0] ??
      null;

   const imageUrl =
      primaryDestination?.imageUrl?.[0] ??
      tour.destinations.find((destination) => destination.imageUrl?.length)?.imageUrl?.[0] ??
      undefined;

   const title = tour.name;
   const description =
      tour.shortDescription ||
      `Descubre ${tour.name} en el catálogo de tours de chipi-chipi.`;

   return {
      title,
      description,
      openGraph: {
         title,
         description,
         type: "website",
         images: [{ url: "/seo/tours.png", width: 1200, height: 630, alt: title }],
      },
      twitter: {
         card: imageUrl ? "summary_large_image" : "summary",
         title,
         description,
         images: ["/seo/tours.png"],
      },
   };
}

export default async function ToursPage({
   searchParams,
}: {
   searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
   const locale = await getRequestLocale();
   const [params, data] = await Promise.all([
      searchParams,
      getToursDiscoveryData(locale),
   ]);

   const requestedTourId = getSearchParamValue(params.tour);
   const initialSelectedTourId = data.tours.some(
      (tour) => tour.id === requestedTourId,
   )
      ? requestedTourId
      : null;

   return (
      <ToursDiscovery
         data={data}
         initialSelectedTourId={initialSelectedTourId}
      />
   );
}
