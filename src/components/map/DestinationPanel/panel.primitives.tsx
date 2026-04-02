import clsx from "clsx";

export function LevelDots({ level, max = 5 }: { level: number; max?: number }) {
   return (
      <span className="flex gap-1.5 items-center">
         {Array.from({ length: max }).map((_, i) => (
            <span
               key={i}
               className={clsx(
                  "w-2.5 h-2.5 rounded-full transition-colors",
                  i < level ? "bg-(--c)" : "bg-border",
               )}
            />
         ))}
      </span>
   );
}

export function StatItem({
   icon,
   label,
}: {
   icon: React.ReactNode;
   label: string;
}) {
   return (
      <span className="flex items-center gap-2 text-sm">
         <span className="opacity-50 shrink-0">{icon}</span>
         <span className="opacity-75">{label}</span>
      </span>
   );
}

// Tag usa --c como CSS custom property: un solo inline style,
// el resto son clases Tailwind v4 con referencia directa (--c)
export function Tag({ label, color }: { label: string; color?: string }) {
   if (color) {
      return (
         <span
            style={{ "--c": color } as React.CSSProperties}
            className="px-2.5 py-1 rounded-full text-xs font-medium border capitalize
                   border-(--c) text-(--c) bg-(--c)/10"
         >
            {label}
         </span>
      );
   }
   return (
      <span
         className="px-2.5 py-1 rounded-full text-xs font-medium border capitalize
                 border-border text-foreground opacity-65"
      >
         {label}
      </span>
   );
}

export function Divider() {
   return <div className="border-t border-border" />;
}
