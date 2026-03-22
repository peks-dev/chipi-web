"use client";

import { useState, type KeyboardEvent } from "react";
import { useThread } from "@openuidev/react-headless";

export function Composer() {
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
      <div className="rounded-[28px] border border-white/40 bg-white/90 p-4 shadow-[0_20px_50px_rgba(15,23,42,0.12)] backdrop-blur">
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
                  placeholder="Cuéntame ciudades, mood, presupuesto o fechas y diseñamos juntos"
                  className="min-h-14 flex-1 resize-none rounded-2xl border border-transparent bg-white/60 px-4 py-3 text-base text-slate-900 outline-none placeholder:text-slate-400 disabled:bg-white/40"
               />
               {isRunning ? (
                  <button
                     type="button"
                     onClick={cancelMessage}
                     className="rounded-full border border-red-100 bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 hover:border-red-200 hover:bg-red-100"
                  >
                     Detener
                  </button>
               ) : (
                  <button
                     type="submit"
                     disabled={!value.trim() || busy}
                     className="rounded-full bg-emerald-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:bg-emerald-300"
                  >
                     Enviar
                  </button>
               )}
            </div>
            <p className="text-xs text-slate-500">
               Enter para enviar · Shift + Enter para salto de línea
            </p>
         </form>
      </div>
   );
}
