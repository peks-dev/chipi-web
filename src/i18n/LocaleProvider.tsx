"use client";

import {
   startTransition,
   createContext,
   useContext,
   useCallback,
   useEffect,
   useMemo,
   useState,
   type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import {
   getOppositeLocale,
   LOCALE_COOKIE_NAME,
   type Locale,
} from "./config";
import { getDictionary, type Dictionary } from "./messages";

interface LocaleContextValue {
   locale: Locale;
   dictionary: Dictionary;
   setLocale: (locale: Locale) => void;
   toggleLocale: () => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({
   children,
   initialLocale,
}: {
   children: ReactNode;
   initialLocale: Locale;
}) {
   const router = useRouter();
   const [locale, setLocaleState] = useState<Locale>(initialLocale);

   useEffect(() => {
      document.documentElement.lang = locale;
      document.cookie = `${LOCALE_COOKIE_NAME}=${locale}; path=/; max-age=31536000; samesite=lax`;
   }, [locale]);

   const setLocale = useCallback((nextLocale: Locale) => {
      setLocaleState(nextLocale);
      document.documentElement.lang = nextLocale;
      document.cookie = `${LOCALE_COOKIE_NAME}=${nextLocale}; path=/; max-age=31536000; samesite=lax`;

      startTransition(() => {
         router.refresh();
      });
   }, [router]);

   const toggleLocale = useCallback(() => {
      setLocale(getOppositeLocale(locale));
   }, [locale, setLocale]);

   const value = useMemo<LocaleContextValue>(
      () => ({
         locale,
         dictionary: getDictionary(locale),
         setLocale,
         toggleLocale,
      }),
      [locale, setLocale, toggleLocale],
   );

   return (
      <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
   );
}

export function useLocale() {
   const context = useContext(LocaleContext);

   if (!context) {
      throw new Error("useLocale must be used inside LocaleProvider");
   }

   return context;
}
