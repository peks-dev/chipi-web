"use client";

import { useThread } from "@openuidev/react-headless";
import { AGENT_NAME } from "./constants";
import { useLocale } from "@/i18n/LocaleProvider";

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
      <div className="flex h-full flex-col items-center justify-center gap-6 text-center">
         <div className="flex max-w-2xl flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.3em]">
               {AGENT_NAME}
            </p>
            <h1 className="text-3xl font-semibold">
               {dictionary.travelDesigner.welcome.title}
            </h1>
            <p className="text-base">
               {dictionary.travelDesigner.welcome.description}
            </p>
         </div>
         <div className="flex flex-wrap justify-center gap-3">
            {dictionary.travelDesigner.welcome.starters.map((displayText, index) => (
               <button
                  key={displayText}
                  type="button"
                  onClick={() =>
                     handleStarter(
                        dictionary.travelDesigner.starterPrompts[index] ?? "",
                     )
                  }
                  disabled={busy}
                  className="rounded-full border px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50"
               >
                  {displayText}
               </button>
            ))}
         </div>
      </div>
   );
}
