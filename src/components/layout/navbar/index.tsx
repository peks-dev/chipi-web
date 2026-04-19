"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import LogoSite from "@/components/layout/Logo";
import { FooterMenuLink } from "@/components/layout/navbar/FooterMenuLink";
import { MenuSection } from "@/components/layout/navbar/MenuSection";
import { PrimaryMenuLink } from "@/components/layout/navbar/PrimaryMenuLink";
import { useNavbarMenuAnimation } from "@/components/layout/navbar/useNavbarMenuAnimation";
import { LocaleToggle } from "@/components/layout/locale/LocaleToggle";
import { useLocale } from "@/i18n/LocaleProvider";

const ThemeToggle = dynamic(
   () =>
      import("@/components/layout/theme/ThemeToggle").then(
         (module) => module.ThemeToggle,
      ),
   { ssr: true },
);

export default function Navbar() {
   const pathname = usePathname();
   const router = useRouter();
   const [isMenuVisible, setIsMenuVisible] = useState(false);
   const { dictionary } = useLocale();
   const primaryLinks = [
      { href: "/", label: dictionary.navbar.home },
      { href: "/tours", label: dictionary.navbar.tours },
      { href: "/map", label: dictionary.navbar.map },
      { href: "/travel-designer", label: dictionary.navbar.designer },
   ];
   const footerSections = [
      {
         title: dictionary.navbar.contact,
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
         title: dictionary.navbar.legal,
         links: [
            {
               href: "/terminos-y-condiciones",
               label: dictionary.navbar.terms,
            },
            {
               href: "/politica-de-cookies",
               label: dictionary.navbar.cookies,
            },
         ],
      },
   ];

   const {
      closeMenu,
      footerRef,
      menuRef,
      panelRef,
      primaryLinkRefs,
      sectionRefs,
   } = useNavbarMenuAnimation({
      isMenuVisible,
      setIsMenuVisible,
   });

   useEffect(() => {
      const scrollContainer = document.getElementById("app-scroll-container");
      if (!scrollContainer) {
         return;
      }

      if (isMenuVisible) {
         scrollContainer.style.overflow = "hidden";
         return () => {
            scrollContainer.style.overflow = "";
         };
      }

      scrollContainer.style.overflow = "";
      return () => {
         scrollContainer.style.overflow = "";
      };
   }, [isMenuVisible]);

   useEffect(() => {
      const handleEscape = (event: KeyboardEvent) => {
         if (event.key === "Escape" && isMenuVisible) {
            closeMenu();
         }
      };

      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
   }, [isMenuVisible, closeMenu]);

   const toggleMenu = () => {
      if (isMenuVisible) {
         closeMenu();
         return;
      }

      setIsMenuVisible(true);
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

   return (
      <header className="fixed top-0 z-30 w-full">
         <div className="px-3 py-2 md:px-4 md:py-3">
            <div className="mx-auto grid w-full grid-cols-[1fr_auto_1fr] items-center gap-3 md:gap-4">
               <div className="flex justify-start">
                  <div className="flex items-center gap-2">
                     <ThemeToggle />
                     <LocaleToggle />
                  </div>
               </div>

               <Link href="/" className="text-base font-semibold tracking-wide">
                  <figure className="h-12 w-12 md:h-16 md:w-16 text-button bg-background p-2 rounded-full">
                     <LogoSite />
                  </figure>
               </Link>

               <div className="flex justify-end">
                  <button
                     type="button"
                     onClick={toggleMenu}
                     aria-expanded={isMenuVisible}
                     aria-controls="site-menu"
                     className="flex h-9 items-center bg-background justify-center rounded-md px-3 text-sm text-button font-medium transition-colors hover:bg-surface"
                  >
                     {isMenuVisible
                        ? dictionary.navbar.close
                        : dictionary.navbar.menu}
                  </button>
               </div>
            </div>
         </div>

         {isMenuVisible ? (
            <>
               <div className="fixed inset-0 z-[-1] bg-background/12 backdrop-blur-md" />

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
                        <div className="flex flex-col">
                           {primaryLinks.map((link, index) => (
                              <PrimaryMenuLink
                                 key={link.href}
                                 {...link}
                                 isActive={pathname === link.href}
                                 onClick={handleInternalNavigation(link.href)}
                                 linkRef={(element) => {
                                    primaryLinkRefs.current[index] = element;
                                 }}
                              />
                           ))}
                        </div>

                        <div
                           ref={footerRef}
                           className="grid gap-8 border-t border-current/10 pt-6 md:grid-cols-2 md:gap-12"
                        >
                           {footerSections.map((section, index) => (
                              <MenuSection
                                 key={section.title}
                                 title={section.title}
                                 sectionRef={(element) => {
                                    sectionRefs.current[index] = element;
                                 }}
                              >
                                 {section.links.map((link) => (
                                    <FooterMenuLink
                                       key={link.href}
                                       link={link}
                                       onNavigate={handleInternalNavigation}
                                    />
                                 ))}
                              </MenuSection>
                           ))}
                        </div>
                     </div>
                  </div>
               </nav>
            </>
         ) : null}
      </header>
   );
}
