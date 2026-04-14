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
         <div className="flex max-w-2xl flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-foreground/60">
               {AGENT_NAME}
            </p>
            <h1 className="text-3xl font-serif font-bold text-foreground">
               {dictionary.travelDesigner.welcome.title}
            </h1>
            <p className="text-base text-foreground/80">
               {dictionary.travelDesigner.welcome.description}
            </p>
         </div>
         <div className="flex flex-wrap justify-center gap-3">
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
