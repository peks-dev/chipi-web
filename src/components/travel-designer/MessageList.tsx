"use client";

import { useEffect, useRef } from "react";
import { useThread } from "@openuidev/react-headless";
import { ChatMessage } from "./ChatMessage";
import { useLocale } from "@/i18n/LocaleProvider";

const VISIBLE_ROLES = new Set(["user", "assistant", "tool"]);

export function MessageList() {
   const { dictionary } = useLocale();
   const { messages, isRunning } = useThread();
   const scrollRef = useRef<HTMLDivElement>(null);

   useEffect(() => {
      if (scrollRef.current) {
         scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
   }, [messages, isRunning]);

   const visible = messages.filter((m) => VISIBLE_ROLES.has(m.role));

   if (visible.length === 0) return null;

   return (
      <div
         ref={scrollRef}
         className="flex h-full flex-col gap-4 overflow-y-auto pr-2"
      >
         {visible.map((message, i) => (
            <ChatMessage
               key={message.id}
               message={message}
               isStreaming={
                  isRunning &&
                  message.role === "assistant" &&
                  i === visible.length - 1
               }
            />
         ))}
         {isRunning && (
            <div className="self-start rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
               {dictionary.travelDesigner.thinking}
            </div>
         )}
      </div>
   );
}
