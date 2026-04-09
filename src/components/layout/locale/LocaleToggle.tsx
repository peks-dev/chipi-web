"use client";

import { useLocale } from "@/i18n/LocaleProvider";

export function LocaleToggle() {
   const { locale, dictionary, toggleLocale } = useLocale();

   return (
      <button
         type="button"
         onClick={toggleLocale}
         className="flex h-9 min-w-12 items-center justify-center rounded-full bg-background px-3 text-xs font-semibold uppercase tracking-[0.18em] text-button transition-colors hover:bg-surface"
         aria-label={dictionary.localeSwitch.label}
      >
         {locale}
      </button>
   );
}
