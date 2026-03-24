"use client";

import {
   ChatProvider,
   openAIMessageFormat,
   openAIAdapter,
} from "@openuidev/react-headless";
import { WelcomeSection } from "./WelcomeSection";
import { MessageList } from "./MessageList";
import { Composer } from "./Composer";

export default function TravelDesigner() {
   return (
      <ChatProvider
         apiUrl="/api/chat"
         streamProtocol={openAIAdapter()}
         messageFormat={openAIMessageFormat}
         data-style="openui-wrapper"
      >
         <div className="flex grow min-h-0 flex-col">
            <div className="flex flex-1 justify-center overflow-hidden px-4 py-6 sm:px-6">
               <div className="flex w-full max-w-4xl flex-1 flex-col gap-6">
                  <div className="flex-1 overflow-hidden bg-surface rounded-3xl p-6 shadow-[0_25px_60px_rgba(15,23,42,0.08)] backdrop-blur">
                     <WelcomeSection />
                     <MessageList />
                  </div>
                  <Composer />
               </div>
            </div>
         </div>
      </ChatProvider>
   );
}
