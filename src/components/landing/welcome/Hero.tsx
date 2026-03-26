import { Button } from "@/components/layout/Button";
import Link from "next/link";
export default function Hero() {
   return (
      <header className="flex flex-col items-center gap-4">
         <h1 className="text-9xl uppercase">tours</h1>
         <p className="text-6xl">privados y relajados</p>
         <nav className="flex justify-between gap-7 mt-3">
            <Link href="/tours">
               <Button>ver tours</Button>
            </Link>
            <Link href="/travel-designer">
               <Button variant="secondary">tour personalizado</Button>
            </Link>
            <Link href="/map">
               <Button variant="secondary">explorar mapa</Button>
            </Link>
         </nav>
      </header>
   );
}
