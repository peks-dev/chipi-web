"use client";

import { useLocale } from "@/i18n/LocaleProvider";

export function TravelDesignerLoading() {
   const { dictionary } = useLocale();

   return (
      <div className="flex h-full w-full items-center justify-center bg-white/10">
         <div className="animate-pulse text-sm">
            {dictionary.travelDesigner.loading}
         </div>
      </div>
   );
}
