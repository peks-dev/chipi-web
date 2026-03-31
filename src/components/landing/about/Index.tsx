import Link from "next/link";
import BadgeCard from "./CardId";
import { Button } from "@/components/layout/Button";

export default function AboutSection() {
   return (
      <section className="h-screen flex items-end justify-center">
         <div>
            <div>
               <BadgeCard />
            </div>
            <nav className="flex gap-4 justify-center mb-3">
               <Button>
                  <Link href={"/tours"}>catalogo de tours</Link>
               </Button>
               <Button>
                  <Link href={"/travel-designer"}>creador de tours</Link>
               </Button>
            </nav>
         </div>
      </section>
   );
}
