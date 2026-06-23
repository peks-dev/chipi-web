"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useThread } from "@openuidev/react-headless";
import { AlertTriangle, X } from "lucide-react";
import { Button } from "@/components/layout/Button";

interface TravelDesignerExitWarningProps {
   dictionary: {
      title: string;
      subtitle: string;
      message: string;
      stay: string;
      leave: string;
      close: string;
   };
}

type PendingNavigation = {
   href: string;
   external: boolean;
};

function isPrimaryPlainClick(event: MouseEvent) {
   return (
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey
   );
}

export function TravelDesignerExitWarning({
   dictionary,
}: TravelDesignerExitWarningProps) {
   const router = useRouter();
   const { messages } = useThread();
   const hasStartedConversation = messages.length > 0;
   const [pendingNavigation, setPendingNavigation] =
      useState<PendingNavigation | null>(null);
   const stayButtonRef = useRef<HTMLButtonElement>(null);
   const allowNavigationRef = useRef(false);

   useEffect(() => {
      if (!pendingNavigation) return;

      stayButtonRef.current?.focus();
   }, [pendingNavigation]);

   useEffect(() => {
      if (!hasStartedConversation) return;

      const handleBeforeUnload = (event: BeforeUnloadEvent) => {
         if (allowNavigationRef.current) return;

         event.preventDefault();
         event.returnValue = "";
      };

      window.addEventListener("beforeunload", handleBeforeUnload);

      return () => {
         window.removeEventListener("beforeunload", handleBeforeUnload);
      };
   }, [hasStartedConversation]);

   useEffect(() => {
      if (!hasStartedConversation) return;

      const handleDocumentClick = (event: MouseEvent) => {
         if (allowNavigationRef.current) return;
         if (!isPrimaryPlainClick(event)) return;
         if (event.defaultPrevented) return;

         const target = event.target;
         if (!(target instanceof Element)) return;

         const anchor = target.closest<HTMLAnchorElement>("a[href]");
         if (!anchor) return;

         if (anchor.target && anchor.target !== "_self") return;
         if (anchor.hasAttribute("download")) return;

         const nextUrl = new URL(anchor.href, window.location.href);
         const currentUrl = new URL(window.location.href);
         const samePage =
            nextUrl.origin === currentUrl.origin &&
            nextUrl.pathname === currentUrl.pathname &&
            nextUrl.search === currentUrl.search;

         if (samePage) return;

         event.preventDefault();
         setPendingNavigation({
            href: nextUrl.href,
            external: nextUrl.origin !== currentUrl.origin,
         });
      };

      document.addEventListener("click", handleDocumentClick, true);

      return () => {
         document.removeEventListener("click", handleDocumentClick, true);
      };
   }, [hasStartedConversation]);

   const handleStay = useCallback(() => {
      setPendingNavigation(null);
   }, []);

   const handleLeave = useCallback(() => {
      if (!pendingNavigation) return;

      const { href, external } = pendingNavigation;
      allowNavigationRef.current = true;
      setPendingNavigation(null);

      if (external) {
         window.location.assign(href);
         return;
      }

      const nextUrl = new URL(href);
      router.push(`${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`);
   }, [pendingNavigation, router]);

   useEffect(() => {
      if (!pendingNavigation) return;

      const handleKeyDown = (event: KeyboardEvent) => {
         if (event.key === "Escape") {
            event.preventDefault();
            handleStay();
         }
      };

      window.addEventListener("keydown", handleKeyDown);

      return () => {
         window.removeEventListener("keydown", handleKeyDown);
      };
   }, [handleStay, pendingNavigation]);

   if (!pendingNavigation) {
      return null;
   }

   return (
      <div
         className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm sm:p-6"
         aria-modal="true"
         role="alertdialog"
         aria-labelledby="exit-warning-title"
         aria-describedby="exit-warning-message"
      >
         <div
            className="relative w-full max-w-md overflow-hidden rounded-[2rem] bg-background shadow-[0_30px_80px_rgba(58,30,12,0.24)]"
            onClick={(event) => event.stopPropagation()}
         >
            <div className="relative px-6 pt-10 sm:pt-12">
               <button
                  type="button"
                  onClick={handleStay}
                  className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-border bg-surface/60 text-foreground/55 backdrop-blur transition-colors hover:bg-surface hover:text-foreground"
                  aria-label={dictionary.close}
               >
                  <X className="h-4 w-4" />
               </button>

               <div className="flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-500/12">
                     <AlertTriangle
                        className="h-8 w-8 text-amber-500"
                        strokeWidth={1.75}
                     />
                  </div>
               </div>
            </div>

            <div className="px-8 pt-5 text-center">
               <h2
                  id="exit-warning-title"
                  className="text-2xl font-semibold leading-tight tracking-tight"
               >
                  {dictionary.title}
               </h2>
               <p className="mt-2 text-sm text-foreground/55">
                  {dictionary.subtitle}
               </p>
            </div>

            <div className="px-6 pb-6 pt-5 sm:px-8 sm:pb-8 sm:pt-6">
               <div className="rounded-2xl bg-surface px-5 py-4">
                  <p
                     id="exit-warning-message"
                     className="text-sm leading-relaxed text-foreground/72"
                  >
                     {dictionary.message}
                  </p>
               </div>

               <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <Button
                     type="button"
                     variant="ghost"
                     className="rounded-xl"
                     onClick={handleLeave}
                  >
                     {dictionary.leave}
                  </Button>
                  <Button
                     ref={stayButtonRef}
                     type="button"
                     className="rounded-xl"
                     onClick={handleStay}
                  >
                     {dictionary.stay}
                  </Button>
               </div>
            </div>
         </div>
      </div>
   );
}
