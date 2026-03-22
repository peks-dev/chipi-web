import type { InputContent, Message } from "@openuidev/react-headless";

export function getTextFromContent(content: Message["content"]): string {
   if (typeof content === "string") return content;

   if (Array.isArray(content)) {
      return (content as InputContent[])
         .map((item) =>
            item.type === "text"
               ? item.text
               : (item.filename ?? item.mimeType ?? "Archivo adjunto"),
         )
         .join("\n");
   }

   return "";
}
