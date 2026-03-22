import Link from "next/link";
import Image from "next/image";
import { AGENT_NAME, LOGO_URL } from "@/components/travel-designer/constants";

export default function Navbar() {
   return (
      <header className="border-b border-white/20 bg-white/80 py-2 px-4 backdrop-blur sticky">
         <div className="mx-auto flex w-full max-w-5xl items-center justify-between">
            <Link
               href="/"
               className="text-base font-semibold tracking-wide text-slate-900"
            >
               <div className="mx-auto flex w-full max-w-5xl items-center gap-3 px-6 py-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-100">
                     <Image
                        src={LOGO_URL}
                        alt={AGENT_NAME}
                        className="h-6 w-6"
                        width={24}
                        height={24}
                     />
                  </div>
                  <div className="flex flex-col">
                     <span className="text-xs font-semibold uppercase tracking-[0.4em] text-emerald-600">
                        chipi • studio
                     </span>
                     <span className="text-lg font-semibold text-slate-900">
                        {AGENT_NAME}
                     </span>
                  </div>
               </div>
            </Link>
            <nav className="flex gap-6 text-sm font-medium text-slate-600">
               <Link href="/" className="transition hover:text-slate-900">
                  Landing
               </Link>
               <Link
                  href="/travel-designer"
                  className="text-emerald-700 transition hover:text-emerald-600"
               >
                  Travel Designer
               </Link>
            </nav>
         </div>
      </header>
   );
}
