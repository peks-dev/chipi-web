import dynamic from "next/dynamic";
import type { Metadata } from "next";
import { TravelDesignerLoading } from "@/components/travel-designer/TravelDesignerLoading";
import { getDictionary } from "@/i18n/messages";
import { getRequestLocale } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
   const locale = await getRequestLocale();
   const dictionary = getDictionary(locale);

   return {
      title: dictionary.travelDesigner.title.replace(" - chipi-chipi", ""),
      description: dictionary.travelDesigner.welcome.description,
      openGraph: {
         title: `${dictionary.travelDesigner.title} | chipi-chipi`,
         description: dictionary.travelDesigner.welcome.description,
         images: [{ url: "/travel-designer/opengraph-image", width: 1200, height: 630, alt: `chipi-chipi - ${dictionary.travelDesigner.title}` }],
      },
      twitter: {
         card: "summary_large_image",
         title: `${dictionary.travelDesigner.title} | chipi-chipi`,
         description: dictionary.travelDesigner.welcome.description,
         images: ["/travel-designer/opengraph-image"],
      },
   };
}

const ChatInterface = dynamic(
   () => import("@/components/travel-designer/index"),
   {
      ssr: true,
      loading: () => <TravelDesignerLoading />,
   },
);

export default function TravelDesignerPage() {
   return (
      <div
         className="min-h-screen h-screen flex flex-col px-4 py-6"
         id="travel-designer"
      >
         <ChatInterface />
      </div>
   );
}
