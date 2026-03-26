import type { Metadata } from "next";

export const metadata: Metadata = {
   title: "Politica de Cookies | chipi-chipi",
   description: "Pagina de politica de cookies de chipi-chipi.",
};

export default function CookiesPolicyPage() {
   return (
      <section className="mx-auto w-full max-w-3xl px-6 pb-16 pt-28 md:pt-36">
         <div className="space-y-8">
            <div className="space-y-3">
               <span className="text-xs font-semibold uppercase tracking-[0.28em] opacity-70">
                  Legal
               </span>
               <h1 className="text-4xl font-semibold md:text-6xl">
                  Politica de Cookies
               </h1>
               <p className="max-w-2xl text-sm leading-7 opacity-75 md:text-base">
                  Sustituye este contenido por la version final de tu politica de
                  cookies. La ruta ya esta creada y enlazada desde el menu.
               </p>
            </div>

            <div className="space-y-6 text-sm leading-7 md:text-base">
               <p>
                  Aqui puedes explicar que cookies utiliza el sitio, con que
                  finalidad se usan, si existen cookies de terceros y como puede
                  gestionarlas la persona usuaria.
               </p>
               <p>
                  Tambien puedes incluir informacion sobre analitica, preferencias
                  de navegacion y los mecanismos disponibles para retirar el
                  consentimiento cuando corresponda.
               </p>
            </div>
         </div>
      </section>
   );
}
