"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { UMAMI_EVENTS, trackUmamiEvent } from "@/lib/analytics/umami";

const ROUTE_EVENTS: Record<
   string,
   (typeof UMAMI_EVENTS)[keyof typeof UMAMI_EVENTS]
> = {
   "/travel-designer": UMAMI_EVENTS.travelDesignerEntered,
   "/tours": UMAMI_EVENTS.toursNavigation,
   "/map": UMAMI_EVENTS.mapNavigation,
};

export function UmamiRouteTracker() {
   const pathname = usePathname();
   const previousPathname = useRef<string | null>(null);

   useEffect(() => {
      if (previousPathname.current === pathname) return;

      previousPathname.current = pathname;

      const event = ROUTE_EVENTS[pathname];
      if (!event) return;

      trackUmamiEvent(event);
   }, [pathname]);

   return null;
}
