import type { Metadata } from "next";

export const metadata: Metadata = {
   title: "Tours | chipi-chipi",
   description: "Selección de tours y experiencias de chipi-chipi.",
};

const tours = [
   {
      title: "Tour Placeholder 01",
      description:
         "Sustituye esta tarjeta por tu primer tour real con nombre, descripcion y CTA.",
   },
   {
      title: "Tour Placeholder 02",
      description:
         "Puedes usar esta segunda tarjeta para otra experiencia destacada o categoria.",
   },
   {
      title: "Tour Placeholder 03",
      description:
         "Deja aqui un tercer tour o una propuesta especial mientras completas el contenido.",
   },
];

export default function ToursPage() {
   return (
      <section className="mx-auto flex w-full max-w-5xl px-6 pb-16 pt-28 md:pt-36">
         <div className="flex w-full flex-col gap-8">
            <div className="space-y-3">
               <span className="text-xs font-semibold uppercase tracking-[0.28em] opacity-70">
                  Experiences
               </span>
               <h1 className="text-4xl font-semibold md:text-6xl">Tours</h1>
               <p className="max-w-2xl text-sm leading-7 opacity-75 md:text-base">
                  Esta pagina ya tiene una estructura minima para listar tours sin
                  romper el render. Puedes reemplazar las tarjetas por contenido
                  real cuando lo tengas listo.
               </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
               {tours.map((tour) => (
                  <article
                     key={tour.title}
                     className="rounded-[1.75rem] bg-surface p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08)]"
                  >
                     <div className="space-y-3">
                        <h2 className="text-2xl font-semibold">{tour.title}</h2>
                        <p className="text-sm leading-7 opacity-75 md:text-base">
                           {tour.description}
                        </p>
                     </div>
                  </article>
               ))}
            </div>
         </div>
      </section>
   );
}
