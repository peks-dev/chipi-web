function SkeletonBlock({ className }: { className: string }) {
   return (
      <div
         className={[
            "animate-pulse rounded-2xl",
            "bg-[linear-gradient(135deg,color-mix(in_srgb,var(--surface)_86%,transparent),color-mix(in_srgb,var(--background-top)_72%,transparent))]",
            className,
         ].join(" ")}
      />
   );
}

function HeroInfoPill() {
   return (
      <div className="flex items-center gap-2 rounded-full border border-background/12 px-4 py-2 backdrop-blur">
         <SkeletonBlock className="h-1.5 w-1.5 rounded-full bg-background/45" />
         <SkeletonBlock className="h-3.5 w-32 bg-background/18" />
      </div>
   );
}

function FilterSection() {
   return (
      <div className="space-y-4">
         <SkeletonBlock className="h-3 w-28 rounded-full" />
         <div className="flex flex-wrap gap-2">
            <SkeletonBlock className="h-8 w-24 rounded-full" />
            <SkeletonBlock className="h-8 w-28 rounded-full" />
            <SkeletonBlock className="h-8 w-22 rounded-full" />
         </div>
      </div>
   );
}

function TourCardSkeleton() {
   return (
      <article className="overflow-hidden rounded-[1.9rem] border border-border bg-background-top">
         <div className="space-y-5 p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
               <div className="space-y-3">
                  <SkeletonBlock className="h-3 w-24 rounded-full" />
                  <SkeletonBlock className="h-10 w-52 sm:w-60" />
               </div>
               <SkeletonBlock className="h-8 w-8 rounded-full" />
            </div>

            <div className="space-y-2">
               <SkeletonBlock className="h-4 w-full" />
               <SkeletonBlock className="h-4 w-5/6" />
            </div>

            <div className="flex flex-wrap gap-2">
               <SkeletonBlock className="h-7 w-24 rounded-full" />
               <SkeletonBlock className="h-7 w-20 rounded-full" />
               <SkeletonBlock className="h-7 w-28 rounded-full" />
            </div>

            <div className="grid grid-cols-3 gap-2">
               <SkeletonBlock className="h-24 rounded-[1.2rem]" />
               <SkeletonBlock className="h-24 rounded-[1.2rem]" />
               <SkeletonBlock className="h-24 rounded-[1.2rem]" />
            </div>
         </div>
      </article>
   );
}

export function ToursPageSkeleton() {
   return (
      <section className="relative w-full">
         <header className="relative">
            <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 pb-10 pt-24 sm:px-6 md:px-8 md:pb-16 md:pt-32">
               <SkeletonBlock className="h-3 w-40 rounded-full" />

               <div className="max-w-4xl space-y-4">
                  <SkeletonBlock className="h-12 w-full max-w-3xl sm:h-14 md:h-20" />
                  <SkeletonBlock className="h-5 w-full max-w-2xl" />
                  <SkeletonBlock className="h-5 w-full max-w-xl" />
               </div>

               <div className="flex flex-wrap gap-3 text-sm">
                  <HeroInfoPill />
                  <HeroInfoPill />
                  <HeroInfoPill />
               </div>
            </div>
         </header>

         <div className="relative mx-auto flex w-full max-w-7xl flex-col xl:flex-row xl:gap-8">
            <aside className="hidden xl:flex xl:w-88 xl:shrink-0 xl:flex-col">
               <div className="sticky top-22 space-y-6 px-6 pb-8 pt-4">
                  <div className="space-y-3">
                     <SkeletonBlock className="h-3 w-24 rounded-full" />
                     <SkeletonBlock className="h-4 w-40" />
                  </div>

                  <FilterSection />
                  <FilterSection />

                  <div className="space-y-4">
                     <SkeletonBlock className="h-3 w-32 rounded-full" />
                     <SkeletonBlock className="h-10 w-full rounded-full" />
                  </div>

                  <div className="space-y-4">
                     <SkeletonBlock className="h-3 w-36 rounded-full" />
                     <SkeletonBlock className="h-10 w-full rounded-full" />
                  </div>

                  <SkeletonBlock className="h-11 w-full rounded-full" />
               </div>
            </aside>

            <div className="min-w-0 flex flex-1 flex-col">
               <div className="px-4 py-5 pb-44 sm:px-6 xl:px-0 xl:pb-32">
                  <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 2xl:grid-cols-3">
                     {Array.from({ length: 6 }).map((_, index) => (
                        <TourCardSkeleton key={index} />
                     ))}
                  </ul>
               </div>
            </div>
         </div>

         <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/92 px-4 py-3 backdrop-blur-md">
            <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4">
               <div className="flex items-center gap-3">
                  <SkeletonBlock className="h-9 w-24 rounded-full" />
                  <SkeletonBlock className="h-3 w-16 rounded-full" />
               </div>
               <div className="flex items-center gap-2">
                  <SkeletonBlock className="h-9 w-22 rounded-full" />
                  <SkeletonBlock className="h-9 w-24 rounded-full" />
                  <SkeletonBlock className="h-9 w-10 rounded-full xl:hidden" />
               </div>
            </div>
         </div>
      </section>
   );
}
