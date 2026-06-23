"use client";

import {
   useState,
   useRef,
   useEffect,
   useSyncExternalStore,
   type KeyboardEvent,
} from "react";
import { useThread } from "@openuidev/react-headless";
import { useLocale } from "@/i18n/LocaleProvider";
import { Button } from "@/components/layout/Button";
import { UMAMI_EVENTS, trackUmamiEvent } from "@/lib/analytics/umami";
import { Send, Square } from "lucide-react";

const subscribeToHydration = () => () => {};
const getHydratedSnapshot = () => true;
const getServerSnapshot = () => false;

function useHydrated() {
   return useSyncExternalStore(
      subscribeToHydration,
      getHydratedSnapshot,
      getServerSnapshot,
   );
}

export function Composer() {
   const { dictionary } = useLocale();
   const [value, setValue] = useState("");
   const hydrated = useHydrated();
   const {
      messages,
      processMessage,
      cancelMessage,
      isRunning,
      isLoadingMessages,
      setMessages,
   } = useThread();
   const textareaRef = useRef<HTMLTextAreaElement>(null);
   const hasTrackedConversationStart = useRef(false);

   const busy = isRunning || isLoadingMessages;
   const canClearChat = hydrated && messages.length > 0;

   useEffect(() => {
      const textarea = textareaRef.current;
      if (!textarea) return;

      textarea.style.height = "auto";
      const newHeight = Math.min(Math.max(textarea.scrollHeight, 48), 200);
      textarea.style.height = `${newHeight}px`;
   }, [value]);

   const handleSubmit = async () => {
      const trimmed = value.trim();
      if (!trimmed || busy) return;

      if (!hasTrackedConversationStart.current) {
         hasTrackedConversationStart.current = true;
         trackUmamiEvent(UMAMI_EVENTS.travelDesignerConversationStarted);
      }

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

   const handleCleanChat = () => {
      if (isRunning) {
         cancelMessage();
      }
      setMessages([]);
      setValue("");
   };

   return (
      <div
         data-travel-designer-intro="composer-shell"
         className="rounded-2xl border border-border/30 focus-within:border-button transition-colors bg-background opacity-0 translate-y-4.5 shadow-none motion-reduce:translate-y-0 motion-reduce:opacity-100 p-3"
      >
         <form
            onSubmit={(e) => {
               e.preventDefault();
               void handleSubmit();
            }}
            className="flex flex-col gap-2"
         >
            <textarea
               ref={textareaRef}
               value={value}
               onChange={(e) => setValue(e.target.value)}
               onKeyDown={onKeyDown}
               disabled={busy}
               rows={1}
               placeholder={dictionary.travelDesigner.composer.placeholder}
               className="min-h-12 max-h-52 flex-1 resize-none bg-transparent px-3 py-2 text-base outline-none transition-colors focus:border-button placeholder:text-foreground/40 disabled:text-foreground/40"
            />
            <div className="flex justify-between items-center">
               <Button
                    type="button"
                    id="clean-chat-btn"
                    onClick={handleCleanChat}
                    variant="ghost"
                    size="sm"
                    disabled={!canClearChat}
                    aria-label={dictionary.travelDesigner.composer.cleanChat}
                >
                  {dictionary.travelDesigner.composer.cleanChat}
               </Button>
               {isRunning ? (
                  <Button
                     type="button"
                     onClick={cancelMessage}
                     variant="primary"
                     size="sm"
                     className="animate-pulse"
                     aria-label={dictionary.travelDesigner.composer.stop}
                  >
                     <Square className="h-4 w-4 fill-current" strokeWidth={0} />
                  </Button>
               ) : (
                  <Button
                     type="submit"
                     disabled={!value.trim() || busy}
                     variant="primary"
                     size="sm"
                     aria-label={dictionary.travelDesigner.composer.send}
                  >
                     <Send className="h-4 w-4" />
                  </Button>
               )}
            </div>
         </form>
      </div>
   );
}
