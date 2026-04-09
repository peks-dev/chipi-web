import { useLocale } from "@/i18n/LocaleProvider";

interface ToursHeroProps {
   totalTours: number;
   minBudget: number;
   maxBudget: number;
}

export function ToursHero({
   totalTours,
   minBudget,
   maxBudget,
}: ToursHeroProps) {
   const { locale, dictionary } = useLocale();

   return (
      <header className="relative">
         <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 pb-10 pt-24 sm:px-6 md:px-8 md:pb-16 md:pt-32">
            <span
               data-tour-hero
               className="text-[0.68rem] font-semibold uppercase tracking-[0.28em]"
            >
               {dictionary.toursPage.eyebrow}
            </span>

            <div data-tour-hero className="max-w-4xl space-y-4">
               <h1 className="text-balance text-4xl leading-none sm:text-5xl md:text-7xl">
                  {dictionary.toursPage.title}
               </h1>
               <p className="max-w-2xl text-md leading-7 md:text-lg">
                  {dictionary.toursPage.description}
               </p>
            </div>

            <ul className="flex flex-wrap gap-3 text-sm" id="general-info">
               <li
                  data-tour-hero
                  className="flex items-center gap-2 rounded-full border border-background/12 px-4 py-2 backdrop-blur"
               >
                  <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                  <span>
                     {totalTours} {dictionary.toursPage.activeTours}
                  </span>
               </li>
               <li
                  data-tour-hero
                  className="flex items-center gap-2 rounded-full border border-background/12 px-4 py-2 backdrop-blur"
               >
                  <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                  <span>
                     {dictionary.toursPage.budgetRange
                        .replace(
                           "{min}",
                           minBudget.toLocaleString(
                              locale === "es" ? "es-MX" : "en-US",
                           ),
                        )
                        .replace(
                           "{max}",
                           maxBudget.toLocaleString(
                              locale === "es" ? "es-MX" : "en-US",
                           ),
                        )}
                  </span>
               </li>
               <li
                  data-tour-hero
                  className="flex items-center gap-2 rounded-full border border-background/12 px-4 py-2 backdrop-blur"
               >
                  <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                  <span>{dictionary.toursPage.departure}</span>
               </li>
            </ul>
         </div>
      </header>
   );
}
