"use client";

import { useScrollProgress } from "@/hooks/useScrollProgress";

export default function ScrollProgress() {
   const progress = useScrollProgress();

   return (
      <div className="fixed top-0 left-0 right-0 z-50 h-1.25 bg-transparent">
         <div
            className="h-full bg-button"
            style={{ width: `${progress * 100}%` }}
         />
      </div>
   );
}
