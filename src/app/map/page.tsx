import type { Metadata } from "next";

export const metadata: Metadata = {
   title: "Map | chipi-chipi",
   description: "Mapa de lugares y experiencias de chipi-chipi.",
};

export default function MapPage() {
   return (
      <section className="mx-auto flex w-full max-w-5xl px-6 pb-16 pt-28 md:pt-36">
         <div className="flex w-full flex-col gap-8">
            <div className="space-y-3">
               <span className="text-xs font-semibold uppercase tracking-[0.28em] opacity-70">
                  Explore
               </span>
               <h1 className="text-4xl font-semibold md:text-6xl">Map</h1>
               <p className="max-w-2xl text-sm leading-7 opacity-75 md:text-base">
                  Esta pagina ya esta lista para recibir tu mapa interactivo,
                  ubicaciones o capas de contenido. Por ahora muestra una base
                  estable para evitar errores de render.
               </p>
            </div>

            <div className="rounded-[2rem] bg-surface p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
               <div className="flex min-h-[420px] items-center justify-center rounded-[1.5rem] border border-current/10 border-dashed px-6 text-center">
                  <p className="max-w-md text-sm leading-7 opacity-70 md:text-base">
                     Placeholder del mapa. Sustituye este bloque por tu
                     implementacion final cuando integres el mapa real.
                  </p>
               </div>
            </div>
         </div>
      </section>
   );
}
