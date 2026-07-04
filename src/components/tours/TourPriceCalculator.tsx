"use client";

import { Minus, Plus } from "lucide-react";
import { formatPrice, getUsdTierPrice } from "./utils";
import type { DisplayCurrency } from "./types";
import { useLocale } from "@/i18n/LocaleProvider";

const MAX_ADULTS = 15;
const MAX_CHILDREN = 10;

interface TourPriceCalculatorProps {
   prices: Record<string, number>;
   childPriceUsd: number | null;
   currency: DisplayCurrency;
   adults: number;
   childCount: number;
   onAdultsChange: (value: number) => void;
   onChildCountChange: (value: number) => void;
}

function CounterButton({
   onClick,
   disabled,
   label,
   icon,
}: {
   onClick: () => void;
   disabled: boolean;
   label: string;
   icon: React.ReactNode;
}) {
   return (
      <button
         type="button"
         onClick={onClick}
         disabled={disabled}
         aria-label={label}
         className="grid h-9 w-9 place-items-center rounded-full border border-border bg-background text-foreground/72 transition-colors hover:bg-surface hover:text-foreground disabled:cursor-not-allowed disabled:opacity-35"
      >
         {icon}
      </button>
   );
}

function CounterRow({
   label,
   hint,
   value,
   min,
   max,
   onChange,
   decreaseLabel,
   increaseLabel,
}: {
   label: string;
   hint: string | null;
   value: number;
   min: number;
   max: number;
   onChange: (value: number) => void;
   decreaseLabel: string;
   increaseLabel: string;
}) {
   return (
      <div className="flex items-center justify-between gap-3">
         <div className="min-w-0">
            <p className="text-sm font-medium">{label}</p>
            {hint ? (
               <p className="text-xs text-foreground/52">{hint}</p>
            ) : null}
         </div>
         <div className="flex shrink-0 items-center gap-3">
            <CounterButton
               onClick={() => onChange(Math.max(min, value - 1))}
               disabled={value <= min}
               label={decreaseLabel}
               icon={<Minus className="h-4 w-4" />}
            />
            <span className="w-6 text-center text-base font-semibold tabular-nums">
               {value}
            </span>
            <CounterButton
               onClick={() => onChange(Math.min(max, value + 1))}
               disabled={value >= max}
               label={increaseLabel}
               icon={<Plus className="h-4 w-4" />}
            />
         </div>
      </div>
   );
}

export function TourPriceCalculator({
   prices,
   childPriceUsd,
   currency,
   adults,
   childCount,
   onAdultsChange,
   onChildCountChange,
}: TourPriceCalculatorProps) {
   const { locale, dictionary } = useLocale();
   const labels = dictionary.toursPage.detail;
   const perPerson = getUsdTierPrice(prices, adults + childCount);

   return (
      <div className="space-y-4 rounded-[1.25rem] bg-surface p-4">
         <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground/45">
            {labels.calculator.title}
         </p>

         <CounterRow
            label={labels.calculator.adults}
            hint={
               perPerson !== null
                  ? `${formatPrice(perPerson, currency, locale)} ${labels.perPerson}`
                  : null
            }
            value={adults}
            min={1}
            max={MAX_ADULTS}
            onChange={onAdultsChange}
            decreaseLabel={labels.calculator.decrease}
            increaseLabel={labels.calculator.increase}
         />

         {childPriceUsd !== null ? (
            <CounterRow
               label={labels.calculator.children}
               hint={`${formatPrice(childPriceUsd, currency, locale)} ${labels.calculator.childPrice}`}
               value={childCount}
               min={0}
               max={MAX_CHILDREN}
               onChange={onChildCountChange}
               decreaseLabel={labels.calculator.decrease}
               increaseLabel={labels.calculator.increase}
            />
         ) : null}
      </div>
   );
}
