"use client";

import { useState, type KeyboardEvent } from "react";
import { useThread } from "@openuidev/react-headless";
import { useLocale } from "@/i18n/LocaleProvider";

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
      <div className="rounded-[28px] border p-4 shadow-[0_20px_50px_rgba(15,23,42,0.12)] backdrop-blur">
         <form
            onSubmit={(e) => {
               e.preventDefault();
               void handleSubmit();
            }}
            className="flex flex-col gap-3"
         >
            <div className="flex items-end gap-3">
               <textarea
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={onKeyDown}
                  disabled={busy}
                  rows={1}
                  placeholder={dictionary.travelDesigner.composer.placeholder}
                  className="min-h-14 flex-1 resize-none rounded-2xl border border-transparent px-4 py-3 text-base outline-none disabled:bg-white/40"
               />
               {isRunning ? (
                  <button
                     type="button"
                     onClick={cancelMessage}
                     className="rounded-full border px-4 py-2 text-sm font-semibold text-red-600"
                  >
                     {dictionary.travelDesigner.composer.stop}
                  </button>
               ) : (
                  <button
                     type="submit"
                     disabled={!value.trim() || busy}
                     className="rounded-full px-5 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:bg-white/40"
                  >
                     {dictionary.travelDesigner.composer.send}
                  </button>
               )}
            </div>
            <p className="text-xs ">
               {dictionary.travelDesigner.composer.hint}
            </p>
         </form>
      </div>
   );
}
