import { ButtonHTMLAttributes, forwardRef } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Variant = "primary" | "secondary" | "ghost" | "destination";
type Size = "sm" | "md" | "lg";
type Destination = "cenote" | "playa" | "ruinas" | "colonial" | "selva";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
   variant?: Variant;
   size?: Size;
   destination?: Destination; // solo aplica cuando variant="destination"
   loading?: boolean;
   fullWidth?: boolean;
}

// ─── Style Maps ──────────────────────────────────────────────────────────────

const base = [
   "inline-flex items-center justify-center gap-2",
   "font-sans font-medium tracking-wide",
   "rounded-lg border transition-all duration-200",
   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-button focus-visible:ring-offset-2",
   "disabled:opacity-40 disabled:cursor-not-allowed",
   "cursor-pointer",
].join(" ");

const variants: Record<Variant, string> = {
   // Café sólido — CTA principal (reservar, contactar)
   primary: [
      "bg-button text-background",
      "border-button",
      "hover:brightness-110 active:brightness-90",
   ].join(" "),

   // Contorno café — acciones secundarias (ver más, filtros)
   secondary: [
      "bg-transparent text-button",
      "border-button",
      "hover:bg-button hover:text-background active:brightness-90",
   ].join(" "),

   // Solo texto con borde sutil — acciones terciarias (cancelar, volver)
   ghost: [
      "bg-transparent text-foreground",
      "border-border",
      "hover:bg-surface active:brightness-95",
   ].join(" "),

   // Color semántico por tipo de destino — chips/tags interactivos
   destination: "border-transparent", // color se aplica en destinationColors
};

const destinationColors: Record<Destination, string> = {
   cenote: "bg-cenote/15   text-cenote   border-cenote/30   hover:bg-cenote/25",
   playa: "bg-playa/15    text-playa    border-playa/30    hover:bg-playa/25",
   ruinas: "bg-ruinas/15   text-ruinas   border-ruinas/30   hover:bg-ruinas/25",
   colonial:
      "bg-colonial/15 text-colonial border-colonial/30 hover:bg-colonial/25",
   selva: "bg-selva/15    text-selva    border-selva/30    hover:bg-selva/25",
};

const sizes: Record<Size, string> = {
   sm: "px-2 py-1 text-sm",
   md: "px-3.5 py-2 text-base",
   lg: "px-5 py-3 text-lg",
};

// ─── Component ───────────────────────────────────────────────────────────────

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
   (
      {
         variant = "primary",
         size = "md",
         destination = "cenote",
         loading = false,
         fullWidth = false,
         disabled,
         className = "",
         children,
         ...props
      },
      ref,
   ) => {
      const variantClasses =
         variant === "destination"
            ? `${variants.destination} ${destinationColors[destination]}`
            : variants[variant];

      const classes = [
         base,
         variantClasses,
         sizes[size],
         fullWidth ? "w-full" : "",
         className,
      ]
         .filter(Boolean)
         .join(" ");

      return (
         <button
            ref={ref}
            disabled={disabled || loading}
            className={classes}
            {...props}
         >
            {loading && (
               <span
                  className="size-4 rounded-full border-2 border-current border-t-transparent animate-spin"
                  aria-hidden="true"
               />
            )}
            {children}
         </button>
      );
   },
);

Button.displayName = "Button";
