import type { FooterSection, NavLink } from "./navbar.types";

export const PRIMARY_LINKS: NavLink[] = [
   { href: "/", label: "home" },
   { href: "/tours", label: "tours" },
   { href: "/map", label: "map" },
   { href: "/travel-designer", label: "designer" },
];

export const FOOTER_SECTIONS: FooterSection[] = [
   {
      title: "contact",
      links: [
         {
            href: "mailto:cotizaciones@chipi-chipi.com",
            label: "cotizaciones@chipi-chipi.com",
         },
         {
            href: "tel:+529994473364",
            label: "+52 999 447 3364",
         },
      ],
   },
   {
      title: "legal",
      links: [
         { href: "/terminos-y-condiciones", label: "terms" },
         { href: "/politica-de-cookies", label: "cookies" },
      ],
   },
];
