"use client";

import { useEffect, useRef, useState } from "react";
import {
   ChatProvider,
   EventType,
   openAIMessageFormat,
   openAIAdapter,
   type ChatLLM,
} from "@openuidev/react-headless";
import gsap from "gsap";
import { WelcomeSection } from "./WelcomeSection";
import { MessageList } from "./MessageList";
import { Composer } from "./Composer";
import { TravelDesignerBetaWarning } from "./TravelDesignerBetaWarning";
import { TravelDesignerExitWarning } from "./TravelDesignerExitWarning";
import { useLocale } from "@/i18n/LocaleProvider";

function createTravelDesignerSessionId() {
   if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
      return `td_${crypto.randomUUID()}`;
   }

   return `td_${Date.now()}_${Math.random().toString(36).slice(2)}`;
}

// Si la respuesta termina sin su cierre, el servidor falló o se cortó la conexión.
// Lanzar el error hace que MessageList avise al visitante.
const chatStreamProtocol: ChatLLM["streamProtocol"] = {
   async *parse(response) {
      let completed = false;

      for await (const event of openAIAdapter().parse(response)) {
         if (event.type === EventType.TEXT_MESSAGE_END) completed = true;
         yield event;
      }

      if (!completed) throw new Error("The chat response was incomplete");
   },
};

function createTravelDesignerLLM(): ChatLLM {
   const sessionId = createTravelDesignerSessionId();

   return {
      send: ({ threadId, messages, signal }) =>
         fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
               threadId,
               travelDesignerSessionId: sessionId,
               messages: openAIMessageFormat.toApi(messages),
            }),
            signal,
         }),
      streamProtocol: chatStreamProtocol,
   };
}

export default function TravelDesigner() {
   const { dictionary } = useLocale();
   const layoutRef = useRef<HTMLDivElement>(null);
   const [llm] = useState(createTravelDesignerLLM);

   useEffect(() => {
      if (!layoutRef.current) return;

      const items = layoutRef.current.querySelectorAll<HTMLElement>(
         "[data-travel-designer-intro]",
      );

      if (items.length === 0) return;

      const reduceMotion = window.matchMedia(
         "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reduceMotion) {
         gsap.set(items, {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            clearProps: "all",
         });
         return;
      }

      const ctx = gsap.context(() => {
         gsap.fromTo(
            items,
            {
               opacity: 0,
               y: 18,
               filter: "blur(12px)",
            },
            {
               opacity: 1,
               y: 0,
               filter: "blur(0px)",
               duration: 0.9,
               delay: 0.28,
               ease: "power3.out",
               stagger: 0.16,
               clearProps: "filter",
            },
         );
      }, layoutRef);

      return () => ctx.revert();
   }, []);

   return (
      <>
         <TravelDesignerBetaWarning
            dictionary={dictionary.travelDesigner.betaWarning}
         />
         <ChatProvider llm={llm}>
            <TravelDesignerExitWarning
               dictionary={dictionary.travelDesigner.exitWarning}
            />
            <div ref={layoutRef} className="flex h-full flex-col">
               {/* Área de mensajes con scroll */}
               <div className="flex-1 overflow-y-auto">
                  <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
                     <div className="rounded-2xl shadow-none pt-[12vh] pb-5">
                        <WelcomeSection />
                        <MessageList />
                     </div>
                  </div>
               </div>

               {/* Composer sticky en el fondo */}
               <div className="sticky bottom-3 z-10 bg-background/95">
                  <div className="mx-auto max-w-4xl">
                     <Composer />
                  </div>
               </div>
            </div>
         </ChatProvider>
      </>
   );
}
