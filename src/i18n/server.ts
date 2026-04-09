import { cookies, headers } from "next/headers";
import {
   DEFAULT_LOCALE,
   isLocale,
   LOCALE_COOKIE_NAME,
   type Locale,
} from "./config";

function getLocaleFromAcceptLanguage(
   headerValue: string | null | undefined,
): Locale {
   if (!headerValue) {
      return DEFAULT_LOCALE;
   }

   const normalized = headerValue.toLowerCase();

   if (normalized.includes("es")) {
      return "es";
   }

   return DEFAULT_LOCALE;
}

export async function getRequestLocale(): Promise<Locale> {
   const cookieStore = await cookies();
   const cookieLocale = cookieStore.get(LOCALE_COOKIE_NAME)?.value;

   if (isLocale(cookieLocale)) {
      return cookieLocale;
   }

   const requestHeaders = await headers();
   return getLocaleFromAcceptLanguage(requestHeaders.get("accept-language"));
}
