import { useRef, useCallback } from "react";

const SWIPE_THRESHOLD = 80;

export function useSwipeToClose(onClose: () => void) {
   const startYRef = useRef<number | null>(null);
   const currentDeltaRef = useRef<number>(0);
   const panelRef = useRef<HTMLDivElement | null>(null);

   const onTouchStart = useCallback((e: React.TouchEvent) => {
      startYRef.current = e.touches[0].clientY;
      currentDeltaRef.current = 0;
      if (panelRef.current) {
         panelRef.current.style.transition = "none";
      }
   }, []);

   const onTouchMove = useCallback((e: React.TouchEvent) => {
      if (startYRef.current === null) return;
      const delta = e.touches[0].clientY - startYRef.current;
      currentDeltaRef.current = delta;
      if (delta > 0 && panelRef.current) {
         panelRef.current.style.transform = `translateY(${delta}px)`;
      }
   }, []);

   const onTouchEnd = useCallback(() => {
      if (panelRef.current) {
         panelRef.current.style.transition = "";
         panelRef.current.style.transform = "";
      }
      if (currentDeltaRef.current > SWIPE_THRESHOLD) {
         onClose();
      }
      startYRef.current = null;
      currentDeltaRef.current = 0;
   }, [onClose]);

   return { panelRef, onTouchStart, onTouchMove, onTouchEnd };
}
