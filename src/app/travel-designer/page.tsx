import dynamic from "next/dynamic";
import type { Metadata } from "next";
import { TravelDesignerLoading } from "@/components/travel-designer/TravelDesignerLoading";
import { getDictionary } from "@/i18n/messages";
import { getRequestLocale } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
   const locale = await getRequestLocale();
   const dictionary = getDictionary(locale);

   return {
      title: dictionary.travelDesigner.title,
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
