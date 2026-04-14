"use client";

import Image from "next/image";
import { Renderer } from "@openuidev/react-lang";
import { travelChatLibrary } from "./destination-library";
import type { Message } from "@openuidev/react-headless";
import { AGENT_NAME, LOGO_URL } from "./constants";
import { getTextFromContent } from "./utils";
import { useLocale } from "@/i18n/LocaleProvider";
import { useTheme } from "@/components/layout/theme/ThemeProvider";
import "./openui-variables.css";

// Aplana el formState de OpenUI en pares clave: valor simples.
// Cada campo puede ser:
//   - Valor primitivo directamente
//   - { value, componentType } → extraemos solo value
//   - Un objeto wrapper (el ID del Form) que envuelve los campos reales
function flattenFormState(obj: Record<string, any>): Record<string, string> {
   const result: Record<string, string> = {};
   for (const [key, raw] of Object.entries(obj)) {
      if (raw === null || raw === undefined) {
         result[key] = "";
      } else if (typeof raw === "object" && !Array.isArray(raw)) {
         if ("value" in raw) {
            // Nodo hoja: { value: "Mérida", componentType: "Input" }
            // Solo nos importa el valor real del campo
            result[key] = String(raw.value ?? "");
         } else {
            // Objeto wrapper (el ID del Form envuelve los campos)
            // bajamos un nivel y repetimos
            Object.assign(result, flattenFormState(raw));
         }
      } else {
         result[key] = String(raw);
      }
   }
   return result;
}

export function ChatMessage({
   message,
   isStreaming,
   onSubmitAction,
   onStateUpdate,
   initialState,
}: {
   message: Message;
   isStreaming: boolean;
   onSubmitAction?: (text: string) => void;
   onStateUpdate?: (messageId: string, state: Record<string, any>) => void;
   initialState?: Record<string, any>;
}) {
   const { dictionary } = useLocale();
   const { theme } = useTheme();

   const handleAction = (action: any) => {
      if (!onSubmitAction) return;

      if (
         action.type === "ContinueConversation" ||
         action.type === "continue_conversation"
      ) {
         const baseText: string =
            action.context ?? action.humanFriendlyMessage ?? "";

         const formState: Record<string, any> | undefined = action.formState;

         if (formState && Object.keys(formState).length > 0) {
            const flat = flattenFormState(formState);
            const formDataText = Object.entries(flat)
               .filter(([, value]) => value !== "") // omitir campos vacíos
               .map(([key, value]) => `${key}: ${value}`)
               .join(", ");
            onSubmitAction(
               formDataText ? `${baseText} — ${formDataText}` : baseText,
            );
         } else {
            onSubmitAction(baseText);
         }
      }

      if (action.type === "OpenUrl" || action.type === "open_url") {
         const url: string = action.url ?? action.params?.url ?? "";
         if (url) window.open(url, "_blank", "noopener,noreferrer");
      }
   };

   if (message.role === "user") {
      return (
         <div className="flex justify-end">
            <div className="rounded-xl px-4 py-3 text-md bg-button/10">
               {getTextFromContent(message.content)}
            </div>
         </div>
      );
   }

   if (message.role === "assistant") {
      return (
         <div className="flex flex-col gap-1">
            <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-background">
               <Image
                  src={LOGO_URL}
                  alt={AGENT_NAME}
                  width={20}
                  height={20}
                  className="h-5 w-5"
               />
            </div>
            <div
               id="openui-wrapper"
               className={`flex-1 rounded-xl text-sm bg-background ${theme}`}
            >
               {message.content ? (
                  <Renderer
                     response={message.content}
                     library={travelChatLibrary}
                     isStreaming={isStreaming}
                     onAction={handleAction}
                     onStateUpdate={(state) =>
                        onStateUpdate?.(message.id, state)
                     }
                     initialState={initialState}
                  />
               ) : (
                  <span className="text-foreground/60">
                     {dictionary.travelDesigner.thinking}
                  </span>
               )}
            </div>
         </div>
      );
   }

   if (message.role === "tool") {
      return (
         <div className="flex justify-start">
            <pre className="max-w-[80%] overflow-x-auto rounded-xl border border-border/30 px-3 py-2 text-xs bg-surface text-foreground/80">
               {message.content}
            </pre>
         </div>
      );
   }

   return null;
}
