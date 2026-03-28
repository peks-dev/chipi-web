import type { FooterSection, NavLink } from "./navbar.types";

export const PRIMARY_LINKS: NavLink[] = [
   { href: "/", label: "Home" },
   { href: "/tours", label: "Tours" },
   { href: "/map", label: "Map" },
   { href: "/travel-designer", label: "Designer" },
];

export const FOOTER_SECTIONS: FooterSection[] = [
   {
      title: "Contacto",
      links: [
         {
            href: "mailto:tu-correo@ejemplo.com",
            label: "tu-correo@ejemplo.com",
         },
         {
            href: "https://wa.me/TU_NUMERO_DE_WHATSAPP",
            label: "WhatsApp: +00 000 000 0000",
            external: true,
         },
      ],
   },
   {
      title: "Legal",
      links: [
         { href: "/terminos-y-condiciones", label: "Terminos y Condiciones" },
         { href: "/politica-de-cookies", label: "Politica de Cookies" },
      ],
   },
];
