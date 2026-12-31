import type { InputContent, Message } from "@openuidev/react-headless";

export function getTextFromContent(content: Message["content"]): string {
   if (typeof content === "string") return content;

   if (Array.isArray(content)) {
      return (content as InputContent[])
         .map((item) => {
            if (item.type === "text") return item.text;
            if (item.type === "binary") {
               return item.filename ?? item.mimeType ?? "Archivo adjunto";
            }
            return item.source.mimeType ?? "Archivo adjunto";
         })
         .join("\n");
   }

   return "";
}
