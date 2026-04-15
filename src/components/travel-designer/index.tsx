"use client";

import {
   ChatProvider,
   openAIMessageFormat,
   openAIAdapter,
} from "@openuidev/react-headless";
import { WelcomeSection } from "./WelcomeSection";
import { MessageList } from "./MessageList";
import { Composer } from "./Composer";
import { TravelDesignerBetaWarning } from "./TravelDesignerBetaWarning";
import { useLocale } from "@/i18n/LocaleProvider";

export default function TravelDesigner() {
   const { dictionary } = useLocale();

   return (
      <>
         <TravelDesignerBetaWarning dictionary={dictionary.travelDesigner.betaWarning} />
         <ChatProvider
            apiUrl="/api/chat"
            streamProtocol={openAIAdapter()}
            messageFormat={openAIMessageFormat}
            data-style="openui-wrapper"
         >
            <div className="flex h-full flex-col">
               {/* Área de mensajes con scroll */}
               <div className="flex-1 overflow-y-auto">
                  <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
                     <div className="rounded-2xl shadow-none pt-[12vh]">
                        <WelcomeSection />
                        <MessageList />
                     </div>
                  </div>
               </div>

               {/* Composer sticky en el fondo */}
               <div className="sticky bottom-0 z-10 bg-background/95 px-4 pb-4 pt-2 sm:px-6">
                  <div className="mx-auto max-w-4xl">
                     <Composer />
                  </div>
               </div>
            </div>
         </ChatProvider>
      </>
   );
}
