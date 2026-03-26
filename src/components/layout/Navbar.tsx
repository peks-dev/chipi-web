"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { usePathname, useRouter } from "next/navigation";
import LogoSite from "@/components/layout/Logo";

const ThemeToggle = dynamic(
   () =>
      import("@/components/layout/theme/ThemeToggle").then(
         (module) => module.ThemeToggle,
      ),
   { ssr: true },
);

type MenuLink = {
   href: string;
   label: string;
};

type ContactLink = MenuLink & {
   external?: boolean;
};

const PRIMARY_LINKS: MenuLink[] = [
   { href: "/", label: "Home" },
   { href: "/tours", label: "Tours" },
   { href: "/map", label: "Map" },
   { href: "/travel-designer", label: "Designer" },
];

const CONTACT_LINKS: ContactLink[] = [
   {
      href: "mailto:tu-correo@ejemplo.com",
      label: "tu-correo@ejemplo.com",
   },
   {
      href: "https://wa.me/TU_NUMERO_DE_WHATSAPP",
      label: "WhatsApp: +00 000 000 0000",
      external: true,
   },
];

const LEGAL_LINKS: MenuLink[] = [
   { href: "/terminos-y-condiciones", label: "Terminos y Condiciones" },
   { href: "/politica-de-cookies", label: "Politica de Cookies" },
];

// ─── Primary link ─────────────────────────────────────────────────────────────
//
// Estructura:
//   <div overflow-hidden>          ← wrapper-máscara (estático)
//     <Link ref={linkRef}>         ← GSAP anima yPercent en este elemento
//       <span> indicador lineal    ← estado activo/hover vía CSS
//       <span> texto del label     ← opacidad vía CSS
//     </Link>
//   </div>
//
// El efecto "text reveal" ocurre porque el link empieza en yPercent: 110
// (debajo del wrapper) y sube a yPercent: 0. El wrapper lo enmascara.

type PrimaryLinkProps = {
   href: string;
   label: string;
   isActive: boolean;
   onClick?: React.MouseEventHandler<HTMLAnchorElement>;
   linkRef?: (element: HTMLAnchorElement | null) => void;
};

function PrimaryMenuLink({
   href,
   label,
   isActive,
   onClick,
   linkRef,
}: PrimaryLinkProps) {
   return (
      <div className="overflow-hidden pb-1 pt-0.5">
         <Link
            ref={linkRef}
            href={href}
            onClick={onClick}
            aria-current={isActive ? "page" : undefined}
            className="group flex items-end gap-4 md:gap-5"
         >
            {/*
               Indicador lineal horizontal:
               · Activo   → ancho fijo, completamente visible
               · Inactivo → ancho 0, invisible
               · Hover    → ancho parcial + semiopacidad
               Transición: cubic-bezier suave, duración larga para que
               el movimiento de la línea se sienta deliberado.
            */}
            <span
               className={[
                  "mb-[0.3em] block h-3 w-3 shrink-0 bg-current md:h-4 md:w-4",
                  "transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  isActive
                     ? "scale-100 opacity-100"
                     : "scale-0 opacity-0 group-hover:scale-75 group-hover:opacity-40",
               ].join(" ")}
            />

            {/*
               Texto:
               · Activo   → opacidad plena
               · Inactivo → opacidad 22% — establece jerarquía sin esconder
               · Hover    → opacidad 62%
            */}
            <span
               className={[
                  "text-4xl font-semibold uppercase tracking-[0.12em] md:text-6xl",
                  "transition-opacity duration-500 ease-out",
                  isActive
                     ? "opacity-100"
                     : "opacity-[0.22] group-hover:opacity-[0.62]",
               ].join(" ")}
            >
               {label}
            </span>
         </Link>
      </div>
   );
}

// ─── Menu section ─────────────────────────────────────────────────────────────

type MenuSectionProps = {
   title: string;
   children: React.ReactNode;
   sectionRef?: (element: HTMLDivElement | null) => void;
};

function MenuSection({ title, children, sectionRef }: MenuSectionProps) {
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

// ─── Navbar ───────────────────────────────────────────────────────────────────

export default function Navbar() {
   const pathname = usePathname();
   const router = useRouter();
   const [isMenuVisible, setIsMenuVisible] = useState(false);

   const menuRef = useRef<HTMLElement | null>(null);
   const panelRef = useRef<HTMLDivElement | null>(null);
   const footerRef = useRef<HTMLDivElement | null>(null); // divisor + secciones
   const timelineRef = useRef<gsap.core.Timeline | null>(null);

   // Refs a los <Link> interiores — GSAP los desplaza en Y dentro del wrapper-máscara
   const primaryLinkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
   const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

   // ── Close ─────────────────────────────────────────────────────────────────

   const closeMenu = (onComplete?: () => void) => {
      if (!isMenuVisible || !panelRef.current || !menuRef.current) {
         setIsMenuVisible(false);
         onComplete?.();
         return;
      }

      const links = primaryLinkRefs.current.filter(Boolean);
      const sections = sectionRefs.current.filter(Boolean);

      timelineRef.current?.kill();
      timelineRef.current = gsap.timeline({
         onComplete: () => {
            setIsMenuVisible(false);
            onComplete?.();
         },
      });

      timelineRef.current
         // Footer desaparece primero — discreto, rápido
         .to([footerRef.current, ...sections], {
            autoAlpha: 0,
            duration: 0.2,
            ease: "power2.in",
         })
         // Links se hunden de vuelta bajo sus wrappers — inverso del reveal
         // stagger from:"end" para que el último link entre primero (más natural al cerrar)
         .to(
            links,
            {
               yPercent: 110,
               duration: 0.4,
               stagger: { each: 0.05, from: "end" },
               ease: "power3.in",
            },
            "<",
         )
         // Panel se desvanece — el último trazo
         .to(
            panelRef.current,
            {
               autoAlpha: 0,
               duration: 0.26,
               ease: "power2.inOut",
            },
            "-=0.12",
         )
         .set(menuRef.current, { pointerEvents: "none" });
   };

   const toggleMenu = () => {
      if (isMenuVisible) {
         closeMenu();
      } else {
         setIsMenuVisible(true);
      }
   };

   const handleInternalNavigation =
      (href: string): React.MouseEventHandler<HTMLAnchorElement> =>
      (event) => {
         event.preventDefault();
         if (pathname === href) {
            closeMenu();
            return;
         }
         closeMenu(() => router.push(href));
      };

   // ── Animation on open ─────────────────────────────────────────────────────

   useEffect(() => {
      if (!isMenuVisible || !menuRef.current || !panelRef.current) return;

      const links = primaryLinkRefs.current.filter(Boolean);
      const sections = sectionRefs.current.filter(Boolean);

      timelineRef.current?.kill();

      // Estados iniciales
      gsap.set(menuRef.current, { autoAlpha: 1, pointerEvents: "auto" });
      gsap.set(panelRef.current, { autoAlpha: 0 });
      // Links arrancan debajo de sus wrappers-máscara
      gsap.set(links, { yPercent: 110 });
      // Footer e secciones invisibles
      gsap.set([footerRef.current, ...sections], { autoAlpha: 0 });

      timelineRef.current = gsap.timeline();

      timelineRef.current
         // 1. Panel aparece con fade limpio — sin movimiento propio.
         //    El movimiento lo protagonizan los links; el panel quieto
         //    da la sensación de "escenario que se ilumina".
         .to(panelRef.current, {
            autoAlpha: 1,
            duration: 0.3,
            ease: "power2.out",
         })

         // 2. Text reveal: los links suben desde abajo del wrapper.
         //    power4.out → arranque veloz, deceleración muy orgánica.
         //    Es la curva que produce la sensación editorial de lujo.
         //    stagger 0.08 = suficiente para leer la secuencia, sin teatralidad.
         .to(
            links,
            {
               yPercent: 0,
               duration: 0.62,
               stagger: 0.08,
               ease: "power4.out",
            },
            "-=0.12",
         )

         // 3. Footer y secciones aparecen cuando los links ya aterrizaron
         .to(
            footerRef.current,
            {
               autoAlpha: 1,
               duration: 0.35,
               ease: "power2.out",
            },
            "-=0.08",
         )
         .to(
            sections,
            {
               autoAlpha: 1,
               duration: 0.3,
               stagger: 0.07,
               ease: "power2.out",
            },
            "<+=0.05",
         );

      return () => {
         timelineRef.current?.kill();
      };
   }, [isMenuVisible]);

   // ─────────────────────────────────────────────────────────────────────────

   return (
      <header className="fixed top-0 z-30 w-full px-3 py-2 md:px-4 md:py-3">
         <div className="mx-auto grid w-full max-w-5xl grid-cols-[1fr_auto_1fr] items-center gap-3 md:gap-4">
            <div className="flex justify-start">
               <ThemeToggle />
            </div>

            <Link href="/" className="text-base font-semibold tracking-wide">
               <figure className="h-10 w-10 md:h-12 md:w-12">
                  <LogoSite />
               </figure>
            </Link>

            <div className="flex justify-end">
               <button
                  type="button"
                  onClick={toggleMenu}
                  aria-expanded={isMenuVisible}
                  aria-controls="site-menu"
                  className="flex h-9 items-center justify-center rounded-md px-3 text-sm font-medium transition-colors hover:bg-surface"
               >
                  {isMenuVisible ? "Close" : "Menu"}
               </button>

               {isMenuVisible ? (
                  <nav
                     ref={menuRef}
                     id="site-menu"
                     className="fixed inset-x-3 bottom-3 top-16 md:inset-x-4 md:bottom-4 md:top-20"
                  >
                     <div
                        ref={panelRef}
                        className="h-full rounded-[1.75rem] bg-surface p-6 shadow-[0_18px_40px_rgba(15,23,42,0.12)] md:p-8"
                     >
                        <div className="flex h-full flex-col justify-between gap-10">
                           {/* Links primarios — cada uno tiene su wrapper-máscara en PrimaryMenuLink */}
                           <div className="flex flex-col">
                              {PRIMARY_LINKS.map((link, index) => (
                                 <PrimaryMenuLink
                                    key={link.href}
                                    href={link.href}
                                    label={link.label}
                                    isActive={pathname === link.href}
                                    onClick={handleInternalNavigation(
                                       link.href,
                                    )}
                                    linkRef={(el) => {
                                       primaryLinkRefs.current[index] = el;
                                    }}
                                 />
                              ))}
                           </div>

                           {/* Secciones inferiores — el ref está en el wrapper completo */}
                           <div
                              ref={footerRef}
                              className="grid gap-8 border-t border-current/10 pt-6 md:grid-cols-2 md:gap-12"
                           >
                              <MenuSection
                                 title="Contacto"
                                 sectionRef={(el) => {
                                    sectionRefs.current[0] = el;
                                 }}
                              >
                                 {CONTACT_LINKS.map((link) => (
                                    <a
                                       key={link.href}
                                       href={link.href}
                                       target={
                                          link.external ? "_blank" : undefined
                                       }
                                       rel={
                                          link.external
                                             ? "noreferrer"
                                             : undefined
                                       }
                                       className="text-sm opacity-50 transition-opacity duration-300 hover:opacity-100 md:text-base"
                                    >
                                       {link.label}
                                    </a>
                                 ))}
                              </MenuSection>

                              <MenuSection
                                 title="Legal"
                                 sectionRef={(el) => {
                                    sectionRefs.current[1] = el;
                                 }}
                              >
                                 {LEGAL_LINKS.map((link) => (
                                    <Link
                                       key={link.href}
                                       href={link.href}
                                       onClick={handleInternalNavigation(
                                          link.href,
                                       )}
                                       className="text-sm opacity-50 transition-opacity duration-300 hover:opacity-100 md:text-base"
                                    >
                                       {link.label}
                                    </Link>
                                 ))}
                              </MenuSection>
                           </div>
                        </div>
                     </div>
                  </nav>
               ) : null}
            </div>
         </div>
      </header>
   );
}
