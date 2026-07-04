"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { Button } from "@/components/layout/Button";
import { useLocale } from "@/i18n/LocaleProvider";
import {
   getPrivacyConsentServerSnapshot,
   getPrivacyConsentSnapshot,
   parsePrivacyConsentSnapshot,
   savePrivacyConsent,
   subscribePrivacyConsent,
} from "@/lib/privacy/consent";

export function PrivacyConsentBanner() {
   const { dictionary } = useLocale();
   const consentSnapshot = useSyncExternalStore(
      subscribePrivacyConsent,
      getPrivacyConsentSnapshot,
      getPrivacyConsentServerSnapshot,
   );
   const consent = useMemo(
      () => parsePrivacyConsentSnapshot(consentSnapshot),
      [consentSnapshot],
   );

   const handlePreference = (analytics: boolean) => {
      savePrivacyConsent(analytics);
   };

   if (consent) {
      return null;
   }

   return (
      <div className="fixed inset-x-3 bottom-3 z-50 md:inset-x-auto md:bottom-4 md:right-4 md:max-w-xl">
         <section
            aria-labelledby="privacy-consent-title"
            className="rounded-3xl border border-border/40 bg-background/95 p-5 text-foreground shadow-[0_18px_50px_rgba(15,23,42,0.18)] backdrop-blur-xl md:p-6"
         >
            <div className="space-y-4">
               <div className="space-y-2">
                  <p
                     id="privacy-consent-title"
                     className="text-sm font-semibold uppercase tracking-[0.22em] text-button"
                  >
                     {dictionary.privacyConsent.title}
                  </p>
                  <p className="text-sm leading-6 opacity-80">
                     {dictionary.privacyConsent.description}
                  </p>
               </div>

               <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <Link
                     href="/aviso-de-privacidad"
                     className="text-sm font-medium text-button underline-offset-4 opacity-80 transition-opacity hover:opacity-100 hover:underline"
                  >
                     {dictionary.privacyConsent.privacyNotice}
                  </Link>

                  <div className="flex flex-col gap-2 sm:flex-row">
                     <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => handlePreference(false)}
                     >
                        {dictionary.privacyConsent.rejectAnalytics}
                     </Button>
                     <Button
                        type="button"
                        variant="primary"
                        size="sm"
                        onClick={() => handlePreference(true)}
                     >
                        {dictionary.privacyConsent.acceptAnalytics}
                     </Button>
                  </div>
               </div>
            </div>
         </section>
      </div>
   );
}
