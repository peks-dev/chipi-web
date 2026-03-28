import Link from "next/link";
import type { MouseEventHandler } from "react";
import type { NavLink } from "./navbar.types";

type PrimaryMenuLinkProps = NavLink & {
   isActive: boolean;
   onClick?: MouseEventHandler<HTMLAnchorElement>;
   linkRef?: (element: HTMLAnchorElement | null) => void;
};

export function PrimaryMenuLink({
   href,
   label,
   isActive,
   onClick,
   linkRef,
}: PrimaryMenuLinkProps) {
   const indicatorClassName = isActive
      ? "scale-100 opacity-100"
      : "scale-0 opacity-0 group-hover:scale-75 group-hover:opacity-40";

   const labelClassName = isActive
      ? "opacity-100"
      : "opacity-[0.22] group-hover:opacity-[0.62]";

   return (
      <div className="overflow-hidden pb-1 pt-0.5">
         <Link
            ref={linkRef}
            href={href}
            onClick={onClick}
            aria-current={isActive ? "page" : undefined}
            className="group flex items-end gap-4 md:gap-5"
         >
            <span
               className={[
                  "mb-[0.3em] block h-3 w-3 shrink-0 bg-current md:h-4 md:w-4",
                  "transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  indicatorClassName,
               ].join(" ")}
            />

            <span
               className={[
                  "text-4xl font-semibold uppercase tracking-[0.12em] md:text-6xl",
                  "transition-opacity duration-500 ease-out",
                  labelClassName,
               ].join(" ")}
            >
               {label}
            </span>
         </Link>
      </div>
   );
}
