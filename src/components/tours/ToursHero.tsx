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
   return (
      <header className="relative">
         <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 pb-10 pt-24 sm:px-6 md:px-8 md:pb-16 md:pt-32">
            <span
               data-tour-hero
               className="text-[0.68rem] font-semibold uppercase tracking-[0.28em]"
            >
               Tours desde Mérida
            </span>

            <div data-tour-hero className="max-w-4xl space-y-4">
               <h1 className="text-balance text-4xl leading-none sm:text-5xl md:text-7xl">
                  Encuentra el tour que se ajusta a tu ritmo.
               </h1>
               <p className="max-w-2xl text-md leading-7 md:text-lg">
                  Explora el catalogo de experiencias de chipi-chipi y filtra
                  por lo que más te interesa.
               </p>
            </div>

            <ul className="flex flex-wrap gap-3 text-sm" id="general-info">
               <li
                  data-tour-hero
                  className="flex items-center gap-2 rounded-full border border-background/12 px-4 py-2 backdrop-blur"
               >
                  <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                  <span>{totalTours} tours activos</span>
               </li>
               <li
                  data-tour-hero
                  className="flex items-center gap-2 rounded-full border border-background/12 px-4 py-2 backdrop-blur"
               >
                  <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                  <span>
                     Presupuestos entre ${minBudget.toLocaleString("es-MX")} y $
                     {maxBudget.toLocaleString("es-MX")}
                  </span>
               </li>
               <li
                  data-tour-hero
                  className="flex items-center gap-2 rounded-full border border-background/12 px-4 py-2 backdrop-blur"
               >
                  <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                  <span>Salida desde Mérida</span>
               </li>
            </ul>
         </div>
      </header>
   );
}
