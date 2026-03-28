import type { ReactNode } from "react";

type MenuSectionProps = {
   title: string;
   children: ReactNode;
   sectionRef?: (element: HTMLDivElement | null) => void;
};

export function MenuSection({
   title,
   children,
   sectionRef,
}: MenuSectionProps) {
   return (
      <div
         ref={sectionRef}
         className="flex h-full flex-col justify-center gap-3 text-center"
      >
         <span className="text-xs font-semibold uppercase tracking-[0.28em] opacity-40">
            {title}
         </span>
         {children}
      </div>
   );
}
