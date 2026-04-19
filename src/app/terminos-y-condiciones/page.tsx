import type { Metadata } from "next";
import { getDictionary } from "@/i18n/messages";
import { getRequestLocale } from "@/i18n/server";

export const metadata: Metadata = {
   title: "Terminos y Condiciones",
   description: "Pagina de terminos y condiciones de chipi-chipi.",
   openGraph: {
      title: "Terminos y Condiciones | chipi-chipi",
      description: "Pagina de terminos y condiciones de chipi-chipi.",
      images: [{ url: "/terminos-y-condiciones/opengraph-image", width: 1200, height: 630, alt: "chipi-chipi - Términos y Condiciones" }],
   },
   twitter: {
      card: "summary_large_image",
      title: "Terminos y Condiciones | chipi-chipi",
      description: "Pagina de terminos y condiciones de chipi-chipi.",
      images: ["/terminos-y-condiciones/opengraph-image"],
   },
};

export default async function TermsAndConditionsPage() {
   const locale = await getRequestLocale();
   const dictionary = getDictionary(locale);

   return (
      <section className="mx-auto w-full max-w-3xl px-6 pb-16 pt-28 md:pt-36">
         <div className="space-y-8">
            <div className="space-y-3">
               <span className="text-xs font-semibold uppercase tracking-[0.28em] opacity-70">
                  {dictionary.legal.section}
               </span>
               <h1 className="text-4xl font-semibold md:text-6xl">
                  {dictionary.legal.terms.title}
               </h1>
               <p className="max-w-2xl text-sm leading-7 opacity-75 md:text-base">
                  {dictionary.legal.terms.description}
               </p>
            </div>

            <div className="space-y-6 text-sm leading-7 md:text-base">
               {dictionary.legal.terms.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
               ))}
            </div>
         </div>
      </section>
   );
}
