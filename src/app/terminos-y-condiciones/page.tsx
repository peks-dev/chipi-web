import type { Metadata } from "next";

export const metadata: Metadata = {
   title: "Terminos y Condiciones | chipi-chipi",
   description: "Pagina de terminos y condiciones de chipi-chipi.",
};

export default function TermsAndConditionsPage() {
   return (
      <section className="mx-auto w-full max-w-3xl px-6 pb-16 pt-28 md:pt-36">
         <div className="space-y-8">
            <div className="space-y-3">
               <span className="text-xs font-semibold uppercase tracking-[0.28em] opacity-70">
                  Legal
               </span>
               <h1 className="text-4xl font-semibold md:text-6xl">
                  Terminos y Condiciones
               </h1>
               <p className="max-w-2xl text-sm leading-7 opacity-75 md:text-base">
                  Sustituye este contenido por la version final de tus terminos y
                  condiciones. Esta pagina ya esta lista para enlazarse desde el
                  menu.
               </p>
            </div>

            <div className="space-y-6 text-sm leading-7 md:text-base">
               <p>
                  Aqui puedes describir las condiciones de uso del sitio, los
                  alcances de tus servicios, limitaciones de responsabilidad,
                  politicas de reserva, cancelacion, pagos y cualquier otra
                  disposicion aplicable.
               </p>
               <p>
                  Si necesitas una estructura mas completa, puedes dividir este
                  contenido en secciones con subtitulos para mejorar la lectura.
               </p>
            </div>
         </div>
      </section>
   );
}
