"use client";

import {
   createContext,
   useContext,
   useEffect,
   useMemo,
   useState,
   type ReactNode,
} from "react";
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
   const [locale, setLocaleState] = useState<Locale>(initialLocale);

   useEffect(() => {
      document.documentElement.lang = locale;
      document.cookie = `${LOCALE_COOKIE_NAME}=${locale}; path=/; max-age=31536000; samesite=lax`;
   }, [locale]);

   const value = useMemo<LocaleContextValue>(
      () => ({
         locale,
         dictionary: getDictionary(locale),
         setLocale: setLocaleState,
         toggleLocale: () => {
            setLocaleState((current) => getOppositeLocale(current));
         },
      }),
      [locale],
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
