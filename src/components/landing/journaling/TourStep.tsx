import { forwardRef } from "react";

interface TourStepProps {
   number: string;
   label: string;
   description: string;
   isLast?: boolean;
}

const TourStep = forwardRef<HTMLLIElement, TourStepProps>(({
   number,
   label,
   description,
   isLast = false,
}, ref) => {
   return (
      <li
         ref={ref}
         className="flex items-center pb-2"
         style={{
            borderBottom: isLast ? "none" : "0.5px solid var(--border)",
         }}
      >
         <span className="font-serif italic leading-none shrink-0 select-none text-3xl lg:text-[5rem] mr-4 lg:mr-10">
            {number}
         </span>

         <div className="flex flex-col gap-0.5 pt-0.5">
            <span className="step-label text-sm lg:text-lg tracking-[0.24em] uppercase font-bold">
               {label}
            </span>
            <span className="step-description text-base lg:text-[19px]">{description}</span>
         </div>
      </li>
   );
});

TourStep.displayName = "TourStep";

export default TourStep;
