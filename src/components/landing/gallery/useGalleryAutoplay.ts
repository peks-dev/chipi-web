"use client";

import { useCallback, useEffect, useRef } from "react";

const AUTOPLAY_DELAY_MS = 4200;

interface UseGalleryAutoplayParams {
   itemCount: number;
   onAdvance: () => void;
}

export function useGalleryAutoplay({
   itemCount,
   onAdvance,
}: UseGalleryAutoplayParams) {
   const autoplayRef = useRef<number | null>(null);

   const clearAutoplay = useCallback(() => {
      if (autoplayRef.current !== null) {
         window.clearInterval(autoplayRef.current);
         autoplayRef.current = null;
      }
   }, []);

   const restartAutoplay = useCallback(() => {
      clearAutoplay();
      autoplayRef.current = window.setInterval(() => {
         onAdvance();
      }, AUTOPLAY_DELAY_MS);
   }, [clearAutoplay, onAdvance]);

   useEffect(() => {
      if (itemCount <= 1) return;

      restartAutoplay();

      return () => {
         clearAutoplay();
      };
   }, [itemCount, onAdvance, restartAutoplay, clearAutoplay]);

   return { restartAutoplay };
}
