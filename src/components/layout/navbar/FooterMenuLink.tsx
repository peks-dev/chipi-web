import Link from "next/link";
import type { MouseEventHandler } from "react";
import type { FooterLink } from "./navbar.types";

const FOOTER_LINK_CLASS_NAME =
   "text-sm opacity-50 transition-opacity duration-300 hover:opacity-100 md:text-base";

type FooterMenuLinkProps = {
   link: FooterLink;
   onNavigate: (href: string) => MouseEventHandler<HTMLAnchorElement>;
};

export function FooterMenuLink({
   link,
   onNavigate,
}: FooterMenuLinkProps) {
   if (link.external || link.href.startsWith("mailto:")) {
      return (
         <a
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noreferrer" : undefined}
            className={FOOTER_LINK_CLASS_NAME}
         >
            {link.label}
         </a>
      );
   }

   return (
      <Link
         href={link.href}
         onClick={onNavigate(link.href)}
         className={FOOTER_LINK_CLASS_NAME}
      >
         {link.label}
      </Link>
   );
}
