"use client";

import { useThread } from "@openuidev/react-headless";
import { AGENT_NAME } from "./constants";
import { useLocale } from "@/i18n/LocaleProvider";
import { Button } from "@/components/layout/Button";

export function WelcomeSection() {
   const { dictionary } = useLocale();
   const { messages, processMessage, isRunning, isLoadingMessages } =
      useThread();

   if (messages.length > 0) return null;

   const busy = isRunning || isLoadingMessages;

   const handleStarter = async (prompt: string) => {
      if (busy) return;
      try {
         await processMessage({ role: "user", content: prompt });
      } catch (err) {
         console.error("Failed to send starter message", err);
      }
   };

   return (
      <div className="flex h-full flex-col items-center justify-center gap-10 text-center">
         <div
            data-travel-designer-intro="welcome-copy"
            className="flex max-w-2xl translate-y-[18px] flex-col gap-4 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
         >
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-foreground/60">
               {AGENT_NAME}
            </p>
            <h1 className="text-balance text-4xl font-bold font-serif text-foreground sm:text-5xl md:text-7xl">
               {dictionary.travelDesigner.welcome.title}
            </h1>
            <p className="max-w-2xl text-md leading-7 text-foreground/80 md:text-lg">
               {dictionary.travelDesigner.welcome.description}
            </p>
         </div>
         <div
            data-travel-designer-intro="welcome-actions"
            className="flex translate-y-[18px] flex-wrap justify-center gap-3 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
         >
            {dictionary.travelDesigner.welcome.starters.map(
               (displayText, index) => (
                  <Button
                     key={displayText}
                     type="button"
                     onClick={() =>
                        handleStarter(
                           dictionary.travelDesigner.starterPrompts[index] ??
                              "",
                        )
                     }
                     disabled={busy}
                     variant="secondary"
                     size="sm"
                  >
                     {displayText}
                  </Button>
               ),
            )}
         </div>
      </div>
   );
}
