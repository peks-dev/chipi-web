"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import LogoSite from "@/components/layout/Logo";
import { FOOTER_SECTIONS, PRIMARY_LINKS } from "@/components/layout/navbar/navbar.data";
import { FooterMenuLink } from "@/components/layout/navbar/FooterMenuLink";
import { MenuSection } from "@/components/layout/navbar/MenuSection";
import { PrimaryMenuLink } from "@/components/layout/navbar/PrimaryMenuLink";
import { useNavbarMenuAnimation } from "@/components/layout/navbar/useNavbarMenuAnimation";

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
   const [isNavbarHidden, setIsNavbarHidden] = useState(false);
   const lastScrollTopRef = useRef(0);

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
      const scrollContainer = document.getElementById("app-scroll-container");
      if (!scrollContainer) {
         return;
      }

      lastScrollTopRef.current = scrollContainer.scrollTop;

      const handleScroll = () => {
         const currentScrollTop = scrollContainer.scrollTop;
         const scrollDelta = currentScrollTop - lastScrollTopRef.current;

         if (isMenuVisible) {
            lastScrollTopRef.current = currentScrollTop;
            return;
         }

         if (currentScrollTop <= 16) {
            setIsNavbarHidden(false);
            lastScrollTopRef.current = currentScrollTop;
            return;
         }

         if (scrollDelta > 8) {
            setIsNavbarHidden(true);
         } else if (scrollDelta < -8) {
            setIsNavbarHidden(false);
         }

         lastScrollTopRef.current = currentScrollTop;
      };

      scrollContainer.addEventListener("scroll", handleScroll, {
         passive: true,
      });

      return () => {
         scrollContainer.removeEventListener("scroll", handleScroll);
      };
   }, [isMenuVisible]);

   const toggleMenu = () => {
      if (isMenuVisible) {
         closeMenu();
         return;
      }

      setIsNavbarHidden(false);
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
         <div
            className={[
               "px-3 py-2 transition-transform duration-300 ease-out md:px-4 md:py-3",
               isNavbarHidden ? "-translate-y-full" : "translate-y-0",
            ].join(" ")}
         >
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
                           {PRIMARY_LINKS.map((link, index) => (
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
                           {FOOTER_SECTIONS.map((section, index) => (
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
