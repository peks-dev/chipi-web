import Link from "next/link";
import BadgeCard from "./CardId";
import { Button } from "@/components/layout/Button";
import { getRequestLocale } from "@/i18n/server";
import { getDictionary } from "@/i18n/messages";

export default async function AboutSection() {
   const locale = await getRequestLocale();
   const dictionary = getDictionary(locale);

   return (
      <section className="h-screen flex items-end justify-center">
         <div>
            <div>
               <BadgeCard />
            </div>
            <nav className="flex gap-4 justify-center mb-3">
               <Button>
                  <Link href={"/tours"}>{dictionary.landing.about.toursCta}</Link>
               </Button>
               <Button>
                  <Link href={"/travel-designer"}>
                     {dictionary.landing.about.designerCta}
                  </Link>
               </Button>
            </nav>
         </div>
      </section>
   );
}
