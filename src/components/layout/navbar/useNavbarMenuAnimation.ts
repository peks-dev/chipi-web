"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

function getDefinedElements<T>(elements: Array<T | null>) {
   return elements.filter((element): element is T => element !== null);
}

type UseNavbarMenuAnimationParams = {
   isMenuVisible: boolean;
   setIsMenuVisible: (value: boolean) => void;
};

export function useNavbarMenuAnimation({
   isMenuVisible,
   setIsMenuVisible,
}: UseNavbarMenuAnimationParams) {
   const menuRef = useRef<HTMLElement | null>(null);
   const panelRef = useRef<HTMLDivElement | null>(null);
   const footerRef = useRef<HTMLDivElement | null>(null);
   const timelineRef = useRef<gsap.core.Timeline | null>(null);
   const primaryLinkRefs = useRef<Array<HTMLAnchorElement | null>>([]);
   const sectionRefs = useRef<Array<HTMLDivElement | null>>([]);

   const closeMenu = (onComplete?: () => void) => {
      if (!isMenuVisible || !menuRef.current || !panelRef.current) {
         setIsMenuVisible(false);
         onComplete?.();
         return;
      }

      const links = getDefinedElements(primaryLinkRefs.current);
      const sections = getDefinedElements(sectionRefs.current);

      timelineRef.current?.kill();
      timelineRef.current = gsap.timeline({
         onComplete: () => {
            setIsMenuVisible(false);
            onComplete?.();
         },
      });

      timelineRef.current
         .to([footerRef.current, ...sections], {
            autoAlpha: 0,
            duration: 0.2,
            ease: "power2.in",
         })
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

   useEffect(() => {
      if (!isMenuVisible || !menuRef.current || !panelRef.current) {
         return;
      }

      const links = getDefinedElements(primaryLinkRefs.current);
      const sections = getDefinedElements(sectionRefs.current);

      timelineRef.current?.kill();

      gsap.set(menuRef.current, { autoAlpha: 1, pointerEvents: "auto" });
      gsap.set(panelRef.current, { autoAlpha: 0 });
      gsap.set(links, { yPercent: 110 });
      gsap.set([footerRef.current, ...sections], { autoAlpha: 0 });

      timelineRef.current = gsap.timeline();

      timelineRef.current
         .to(panelRef.current, {
            autoAlpha: 1,
            duration: 0.3,
            ease: "power2.out",
         })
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

   return {
      closeMenu,
      footerRef,
      menuRef,
      panelRef,
      primaryLinkRefs,
      sectionRefs,
   };
}
