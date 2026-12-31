"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useThread } from "@openuidev/react-headless";
import { ChatMessage } from "./ChatMessage";
import { useLocale } from "@/i18n/LocaleProvider";

const VISIBLE_ROLES = new Set(["user", "assistant", "tool"]);

type FormState = Record<string, unknown>;

export function MessageList() {
   const { dictionary } = useLocale();
   const { messages, isRunning, threadError, processMessage } = useThread();
   const listRef = useRef<HTMLDivElement>(null);
   const bottomRef = useRef<HTMLDivElement>(null);

   // Persiste el estado de los formularios por messageId para evitar
   // que se reinicien si el componente re-renderiza
   const [formStates, setFormStates] = useState<Record<string, FormState>>({});

   const visible = messages.filter((m) => VISIBLE_ROLES.has(m.role));
   const lastVisibleMessage = visible.at(-1);

   const scrollToBottom = useCallback((behavior: ScrollBehavior = "smooth") => {
      const bottom = bottomRef.current;
      if (!bottom) return;

      const reduceMotion = window.matchMedia(
         "(prefers-reduced-motion: reduce)",
      ).matches;
      const resolvedBehavior = reduceMotion ? "auto" : behavior;

      requestAnimationFrame(() => {
         bottom.scrollIntoView({
            block: "start",
            behavior: resolvedBehavior,
         });

         requestAnimationFrame(() => {
            bottom.scrollIntoView({
               block: "start",
               behavior: "auto",
            });
         });
      });
   }, []);

   useEffect(() => {
      scrollToBottom(isRunning ? "auto" : "smooth");
   }, [
      visible.length,
      lastVisibleMessage?.id,
      lastVisibleMessage?.content,
      isRunning,
      threadError,
      scrollToBottom,
   ]);

   useEffect(() => {
      const list = listRef.current;

      if (!list || typeof ResizeObserver === "undefined") return;

      const observer = new ResizeObserver(() => {
         scrollToBottom("auto");
      });

      observer.observe(list);

      return () => observer.disconnect();
   }, [scrollToBottom]);

   if (visible.length === 0) return null;

   return (
      <div ref={listRef} className="flex flex-col gap-4">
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
         {threadError && !isRunning && (
            <p
               role="alert"
               className="self-start rounded-lg border border-border/30 bg-background/50 px-3 py-1.5 text-sm text-foreground/80"
            >
               {dictionary.travelDesigner.error}
            </p>
         )}
         <div ref={bottomRef} aria-hidden="true" />
      </div>
   );
}
