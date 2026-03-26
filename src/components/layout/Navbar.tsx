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
      <Link
         ref={linkRef}
         href={href}
         onClick={onClick}
         className={`text-4xl font-semibold uppercase tracking-[0.12em] transition md:text-6xl ${
            isActive ? "opacity-100" : "opacity-45 hover:opacity-70"
         }`}
         aria-current={isActive ? "page" : undefined}
      >
         <span className="flex items-center gap-3">
            <span
               className={`h-2.5 w-2.5 transition ${
                  isActive ? "bg-current" : "bg-transparent"
               }`}
            />
            {label}
         </span>
      </Link>
   );
}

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
         <span className="text-xs font-semibold uppercase tracking-[0.28em] opacity-70">
            {title}
         </span>
         {children}
      </div>
   );
}

export default function Navbar() {
   const pathname = usePathname();
   const router = useRouter();
   const [isMenuVisible, setIsMenuVisible] = useState(false);
   const menuRef = useRef<HTMLElement | null>(null);
   const panelRef = useRef<HTMLDivElement | null>(null);
   const timelineRef = useRef<gsap.core.Timeline | null>(null);
   const primaryLinkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
   const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

   const openMenu = () => {
      if (isMenuVisible) return;
      setIsMenuVisible(true);
   };

   const closeMenu = (onComplete?: () => void) => {
      if (!isMenuVisible || !panelRef.current || !menuRef.current) {
         setIsMenuVisible(false);
         onComplete?.();
         return;
      }

      const primaryLinks = primaryLinkRefs.current.filter(Boolean);
      const sections = sectionRefs.current.filter(Boolean);

      timelineRef.current?.kill();
      timelineRef.current = gsap.timeline({
         onComplete: () => {
            setIsMenuVisible(false);
            onComplete?.();
         },
      });

      timelineRef.current
         .to(sections.slice().reverse(), {
            autoAlpha: 0,
            y: 10,
            duration: 0.18,
            stagger: 0.04,
            ease: "power2.in",
         })
         .to(
            primaryLinks.slice().reverse(),
            {
               autoAlpha: 0,
               x: -10,
               duration: 0.18,
               stagger: 0.028,
               ease: "power1.inOut",
            },
            "-=0.1",
         )
         .to(
            panelRef.current,
            {
               autoAlpha: 0,
               y: 18,
               scale: 0.985,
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
         return;
      }

      openMenu();
   };

   const handleInternalNavigation =
      (href: string): React.MouseEventHandler<HTMLAnchorElement> =>
      (event) => {
         event.preventDefault();

         if (pathname === href) {
            closeMenu();
            return;
         }

         closeMenu(() => {
            router.push(href);
         });
      };

   useEffect(() => {
      if (!isMenuVisible || !menuRef.current || !panelRef.current) return;

      const primaryLinks = primaryLinkRefs.current.filter(Boolean);
      const sections = sectionRefs.current.filter(Boolean);

      timelineRef.current?.kill();

      gsap.set(menuRef.current, {
         autoAlpha: 1,
         pointerEvents: "auto",
      });
      gsap.set(panelRef.current, {
         autoAlpha: 0,
         y: 20,
         scale: 0.985,
         transformOrigin: "top right",
      });
      gsap.set(primaryLinks, {
         autoAlpha: 0,
         x: -12,
      });
      gsap.set(sections, {
         autoAlpha: 0,
         y: 16,
      });

      timelineRef.current = gsap.timeline();
      timelineRef.current
         .to(panelRef.current, {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.34,
            ease: "power2.out",
         })
         .to(
            primaryLinks,
            {
               autoAlpha: 1,
               x: 0,
               duration: 0.3,
               stagger: 0.03,
               ease: "power2.out",
               onComplete: () => {
                  gsap.set(primaryLinks, { clearProps: "opacity,visibility,transform" });
               },
            },
            "-=0.16",
         )
         .to(
            sections,
            {
               autoAlpha: 1,
               y: 0,
               duration: 0.28,
               stagger: 0.06,
               ease: "power2.out",
            },
            "-=0.18",
         );

      return () => {
         timelineRef.current?.kill();
      };
   }, [isMenuVisible]);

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
                           <div className="flex flex-col gap-4 md:gap-5">
                              {PRIMARY_LINKS.map((link, index) => (
                                 <PrimaryMenuLink
                                    key={link.href}
                                    href={link.href}
                                    label={link.label}
                                    isActive={pathname === link.href}
                                    onClick={handleInternalNavigation(link.href)}
                                    linkRef={(element) => {
                                       primaryLinkRefs.current[index] = element;
                                    }}
                                 />
                              ))}
                           </div>

                           <div className="grid gap-8 border-t border-current/10 pt-6 md:grid-cols-2 md:gap-12">
                              <MenuSection
                                 title="Contacto"
                                 sectionRef={(element) => {
                                    sectionRefs.current[0] = element;
                                 }}
                              >
                                 {CONTACT_LINKS.map((link) => (
                                    <a
                                       key={link.href}
                                       href={link.href}
                                       target={link.external ? "_blank" : undefined}
                                       rel={link.external ? "noreferrer" : undefined}
                                       className="text-sm transition hover:opacity-70 md:text-base"
                                    >
                                       {link.label}
                                    </a>
                                 ))}
                              </MenuSection>

                              <MenuSection
                                 title="Legal"
                                 sectionRef={(element) => {
                                    sectionRefs.current[1] = element;
                                 }}
                              >
                                 {LEGAL_LINKS.map((link) => (
                                    <Link
                                       key={link.href}
                                       href={link.href}
                                       onClick={handleInternalNavigation(link.href)}
                                       className="text-sm transition hover:opacity-70 md:text-base"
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
