"use client";

import { useEffect, useRef, useState } from "react";
import { useThread } from "@openuidev/react-headless";
import { ChatMessage } from "./ChatMessage";
import { useLocale } from "@/i18n/LocaleProvider";

const VISIBLE_ROLES = new Set(["user", "assistant", "tool"]);

export function MessageList() {
   const { dictionary } = useLocale();
   const { messages, isRunning, processMessage } = useThread();
   const scrollRef = useRef<HTMLDivElement>(null);

   // Persiste el estado de los formularios por messageId para evitar
   // que se reinicien si el componente re-renderiza
   const [formStates, setFormStates] = useState<
      Record<string, Record<string, any>>
   >({});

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
         className="flex h-full flex-col gap-4 overflow-y-auto"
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
               // Recupera el estado guardado del formulario de este mensaje
               initialState={formStates[message.id]}
               // Guarda el estado del formulario cada vez que el usuario
               // interactúa con un campo (Input, Select, TextArea, etc.)
               onStateUpdate={(messageId, state) => {
                  setFormStates((prev) => ({ ...prev, [messageId]: state }));
               }}
               // Cuando el usuario hace clic en un botón o submit del formulario,
               // enviamos el texto al agente como nuevo mensaje del usuario
               onSubmitAction={(text) => {
                  processMessage({ role: "user", content: text });
               }}
            />
         ))}
         {isRunning && (
            <div className="self-start rounded-lg border border-border/30 bg-background/50 px-3 py-1.5 text-sm text-foreground/50 animate-pulse">
               {dictionary.travelDesigner.thinking}
            </div>
         )}
      </div>
   );
}
