interface DragHandleProps {
   onTouchStart: (e: React.TouchEvent) => void;
   onTouchMove: (e: React.TouchEvent) => void;
   onTouchEnd: () => void;
}

export function DragHandle({
   onTouchStart,
   onTouchMove,
   onTouchEnd,
}: DragHandleProps) {
   return (
      <div
         className="flex justify-center pt-3 pb-1 shrink-0 touch-none cursor-grab active:cursor-grabbing"
         onTouchStart={onTouchStart}
         onTouchMove={onTouchMove}
         onTouchEnd={onTouchEnd}
      >
         <div className="w-10 h-1 rounded-full opacity-30 bg-foreground" />
      </div>
   );
}
