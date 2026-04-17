"use client";

import { useState, type KeyboardEvent } from "react";
import { useThread } from "@openuidev/react-headless";
import { useLocale } from "@/i18n/LocaleProvider";
import { Button } from "@/components/layout/Button";

export function Composer() {
   const { dictionary } = useLocale();
   const [value, setValue] = useState("");
   const { processMessage, cancelMessage, isRunning, isLoadingMessages } =
      useThread();

   const busy = isRunning || isLoadingMessages;

   const handleSubmit = async () => {
      const trimmed = value.trim();
      if (!trimmed || busy) return;

      setValue("");
      try {
         await processMessage({ role: "user", content: trimmed });
      } catch {
         setValue(trimmed);
      }
   };

   const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
         e.preventDefault();
         void handleSubmit();
      }
   };

   return (
      <div
         data-travel-designer-intro="composer-shell"
         className="rounded-2xl opacity-0 translate-y-[18px] shadow-none motion-reduce:translate-y-0 motion-reduce:opacity-100"
      >
         <form
            onSubmit={(e) => {
               e.preventDefault();
               void handleSubmit();
            }}
            className="flex flex-col gap-2 "
         >
            <div className="flex gap-2 justify-center">
               <textarea
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={onKeyDown}
                  disabled={busy}
                  rows={1}
                  placeholder={dictionary.travelDesigner.composer.placeholder}
                  className="min-h-12 flex-1 resize-none rounded-xl border border-border/30 bg-background px-3 py-2 text-base outline-none transition-colors focus:border-button placeholder:text-foreground/40 disabled:bg-surface/50 disabled:text-foreground/40"
               />
               {isRunning ? (
                  <Button
                     type="button"
                     onClick={cancelMessage}
                     variant="ghost"
                     size="sm"
                  >
                     {dictionary.travelDesigner.composer.stop}
                  </Button>
               ) : (
                  <Button
                     type="submit"
                     disabled={!value.trim() || busy}
                     variant="primary"
                     size="sm"
                  >
                     {dictionary.travelDesigner.composer.send}
                  </Button>
               )}
            </div>
         </form>
      </div>
   );
}
