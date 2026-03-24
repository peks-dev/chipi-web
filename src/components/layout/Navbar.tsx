import Link from "next/link";
import dynamic from "next/dynamic";
import { AGENT_NAME } from "@/components/travel-designer/constants";
import LogoSite from "@/components/layout/Logo";

const ThemeToggle = dynamic(
   () =>
      import("@/components/layout/theme/ThemeToggle").then(
         (module) => module.ThemeToggle,
      ),
   { ssr: true },
);

export default function Navbar() {
   return (
      <header className="bg-background py-2 px-4 backdrop-blur sticky">
         <div className="mx-auto flex w-full max-w-5xl items-center justify-between">
            <Link href="/" className="text-base font-semibold tracking-wide ">
               <div className="mx-auto flex w-full max-w-5xl items-center gap-3 px-6 py-4">
                  <figure className="h-20 w-20 ">
                     <LogoSite />
                  </figure>
                  <div className="flex flex-col">
                     <span className="text-xs font-semibold uppercase tracking-[0.4em]">
                        chipi • studio
                     </span>
                     <span className="text-lg font-semibold ">
                        {AGENT_NAME}
                     </span>
                  </div>
               </div>
            </Link>
            <div className="flex items-center gap-4">
               <nav className="flex gap-6 text-sm font-medium">
                  <Link href="/" className="transition">
                     Landing
                  </Link>
                  <Link href="/travel-designer" className="">
                     Travel Designer
                  </Link>
               </nav>
               <ThemeToggle />
            </div>
         </div>
      </header>
   );
}
