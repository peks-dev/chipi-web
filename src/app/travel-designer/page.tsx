import { Metadata } from "next";

export const metadata: Metadata = {
   title: "Travel Designer - chipi-chipi",
};

import dynamic from "next/dynamic";

const ChatInterface = dynamic(
   () => import("@/components/travel-designer/index"),
   {
      ssr: true,
      loading: () => (
         <div className="flex h-full w-full items-center justify-center bg-white/10">
            <div className="animate-pulse text-sm text-slate-500">
               Cargando Travel Designer...
            </div>
         </div>
      ),
   },
);

export default function TravelDesignerPage() {
   return (
      <div className="h-screen flex flex-col">
         <ChatInterface />
      </div>
   );
}
