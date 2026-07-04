"use client";

import { useMemo, useSyncExternalStore } from "react";
import Script from "next/script";
import { UmamiRouteTracker } from "@/components/analytics/UmamiRouteTracker";
import { notifyUmamiReady } from "@/lib/analytics/umami";
import {
   getPrivacyConsentServerSnapshot,
   getPrivacyConsentSnapshot,
   parsePrivacyConsentSnapshot,
   subscribePrivacyConsent,
} from "@/lib/privacy/consent";

const DEFAULT_UMAMI_SCRIPT_URL = "https://cloud.umami.is/script.js";

function isUmamiEnabled() {
   const flag = process.env.NEXT_PUBLIC_UMAMI_ENABLED;

   if (flag === "false" || flag === "0" || flag === "off") {
      return false;
   }

   if (flag === "true" || flag === "1" || flag === "on") {
      return true;
   }

   return process.env.NODE_ENV === "production";
}

export function UmamiAnalytics() {
   const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
   const consentSnapshot = useSyncExternalStore(
      subscribePrivacyConsent,
      getPrivacyConsentSnapshot,
      getPrivacyConsentServerSnapshot,
   );
   const consent = useMemo(
      () => parsePrivacyConsentSnapshot(consentSnapshot),
      [consentSnapshot],
   );

   if (!websiteId || !isUmamiEnabled() || consent?.analytics !== true) {
      return null;
   }

   const scriptUrl =
      process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL ?? DEFAULT_UMAMI_SCRIPT_URL;
   const hostUrl = process.env.NEXT_PUBLIC_UMAMI_HOST_URL;
   const allowedDomains = process.env.NEXT_PUBLIC_UMAMI_ALLOWED_DOMAINS;

   return (
      <>
         <Script
            src={scriptUrl}
            data-website-id={websiteId}
            data-domains={allowedDomains}
            data-host-url={hostUrl}
            data-do-not-track="true"
            strategy="afterInteractive"
            onReady={notifyUmamiReady}
         />
         <UmamiRouteTracker />
      </>
   );
}
