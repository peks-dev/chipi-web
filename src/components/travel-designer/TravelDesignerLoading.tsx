"use client";

import { useLocale } from "@/i18n/LocaleProvider";

export function TravelDesignerLoading() {
   const { dictionary } = useLocale();

   return (
      <div className="flex h-full w-full items-center justify-center bg-surface">
         <div className="text-sm text-foreground/60">
            {dictionary.travelDesigner.loading}
         </div>
      </div>
   );
}
