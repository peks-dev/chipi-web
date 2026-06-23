export const PRIVACY_CONSENT_VERSION = "2026-06-23";
export const PRIVACY_CONSENT_STORAGE_KEY = "chipi_privacy_consent";
export const PRIVACY_CONSENT_CHANGE_EVENT = "chipi:privacy-consent-change";

export type PrivacyConsent = {
   analytics: boolean;
   version: string;
   updatedAt: string;
};

function isConsent(value: unknown): value is PrivacyConsent {
   if (typeof value !== "object" || value === null || Array.isArray(value)) {
      return false;
   }

   const candidate = value as Record<string, unknown>;

   return (
      typeof candidate.analytics === "boolean" &&
      candidate.version === PRIVACY_CONSENT_VERSION &&
      typeof candidate.updatedAt === "string"
   );
}

export function readPrivacyConsent() {
   if (typeof window === "undefined") return null;

   return parsePrivacyConsentSnapshot(
      window.localStorage.getItem(PRIVACY_CONSENT_STORAGE_KEY),
   );
}

export function parsePrivacyConsentSnapshot(snapshot: string | null) {
   try {
      if (!snapshot) return null;

      const parsed: unknown = JSON.parse(snapshot);
      return isConsent(parsed) ? parsed : null;
   } catch {
      return null;
   }
}

export function subscribePrivacyConsent(onStoreChange: () => void) {
   if (typeof window === "undefined") return () => {};

   const handleStorage = (event: StorageEvent) => {
      if (event.key === PRIVACY_CONSENT_STORAGE_KEY) {
         onStoreChange();
      }
   };

   window.addEventListener(PRIVACY_CONSENT_CHANGE_EVENT, onStoreChange);
   window.addEventListener("storage", handleStorage);

   return () => {
      window.removeEventListener(PRIVACY_CONSENT_CHANGE_EVENT, onStoreChange);
      window.removeEventListener("storage", handleStorage);
   };
}

export function getPrivacyConsentSnapshot() {
   if (typeof window === "undefined") return "";

   return window.localStorage.getItem(PRIVACY_CONSENT_STORAGE_KEY) ?? "";
}

export function getPrivacyConsentServerSnapshot() {
   return "";
}

export function savePrivacyConsent(analytics: boolean) {
   if (typeof window === "undefined") return;

   const consent: PrivacyConsent = {
      analytics,
      version: PRIVACY_CONSENT_VERSION,
      updatedAt: new Date().toISOString(),
   };

   window.localStorage.setItem(
      PRIVACY_CONSENT_STORAGE_KEY,
      JSON.stringify(consent),
   );
   window.dispatchEvent(
      new CustomEvent<PrivacyConsent>(PRIVACY_CONSENT_CHANGE_EVENT, {
         detail: consent,
      }),
   );
}
