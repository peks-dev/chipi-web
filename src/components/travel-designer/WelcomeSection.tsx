"use client";

import { useThread } from "@openuidev/react-headless";
import { AGENT_NAME, starters, welcomeContent } from "./constants";

export function WelcomeSection() {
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
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600">
               {AGENT_NAME}
            </p>
            <h1 className="text-3xl font-semibold text-slate-900">
               {welcomeContent.title}
            </h1>
            <p className="text-base text-slate-600">
               {welcomeContent.description}
            </p>
         </div>
         <div className="flex flex-wrap justify-center gap-3">
            {starters.map((s) => (
               <button
                  key={s.displayText}
                  type="button"
                  onClick={() => handleStarter(s.prompt)}
                  disabled={busy}
                  className="rounded-full border border-emerald-100 bg-white/90 px-4 py-2 text-sm font-medium text-emerald-700 transition hover:border-emerald-200 hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50"
               >
                  {s.displayText}
               </button>
            ))}
         </div>
      </div>
   );
}
