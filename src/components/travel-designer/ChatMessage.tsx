import Image from "next/image";
import { Renderer } from "@openuidev/react-lang";
import { openuiChatLibrary } from "@openuidev/react-ui";
import type { Message } from "@openuidev/react-headless";
import { AGENT_NAME, LOGO_URL } from "./constants";
import { getTextFromContent } from "./utils";
import { useLocale } from "@/i18n/LocaleProvider";

export function ChatMessage({
   message,
   isStreaming,
}: {
   message: Message;
   isStreaming: boolean;
}) {
   const { dictionary } = useLocale();

   if (message.role === "user") {
      return (
         <div className="flex justify-end">
            <div className="max-w-[80%] rounded-3xl px-4 py-3 text-sm text-white shadow-lg">
               {getTextFromContent(message.content)}
            </div>
         </div>
      );
   }

   if (message.role === "assistant") {
      return (
         <div className="flex items-start gap-3">
            <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-full">
               <Image
                  src={LOGO_URL}
                  alt={AGENT_NAME}
                  width={20}
                  height={20}
                  className="h-5 w-5"
               />
            </div>
            <div className="max-w-[80%] flex-1 rounded-3xl px-4 py-3 text-sm shadow">
               {message.content ? (
                  <Renderer
                     response={message.content}
                     library={openuiChatLibrary}
                     isStreaming={isStreaming}
                  />
               ) : (
                  <span className="">{dictionary.travelDesigner.thinking}</span>
               )}
            </div>
         </div>
      );
   }

   if (message.role === "tool") {
      return (
         <div className="flex justify-start">
            <pre className="max-w-[80%] overflow-x-auto rounded-2xl border border-slate-100 px-3 py-2 text-xs">
               {message.content}
            </pre>
         </div>
      );
   }

   return null;
}
