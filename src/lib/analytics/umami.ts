export const UMAMI_EVENTS = {
   travelDesignerEntered: "travel_designer_entered",
   travelDesignerConversationStarted: "travel_designer_conversation_started",
   travelDesignerHandoffSubmitted: "travel_designer_handoff_submitted",
   toursNavigation: "tours_navigation",
   mapNavigation: "map_navigation",
} as const;

type UmamiEventName = (typeof UMAMI_EVENTS)[keyof typeof UMAMI_EVENTS];
type UmamiEventData = Record<string, string | number | boolean | null>;
type UmamiTrack = {
   (): void;
   (eventName: string, data?: UmamiEventData): void;
};

declare global {
   interface Window {
      umami?: {
         track: UmamiTrack;
      };
   }
}

type PendingEvent = {
   name: UmamiEventName;
   data?: UmamiEventData;
};

const pendingEvents: PendingEvent[] = [];
const MAX_PENDING_EVENTS = 20;

function isBrowser() {
   return typeof window !== "undefined";
}

function flushPendingUmamiEvents() {
   if (!isBrowser() || !window.umami) return;

   while (pendingEvents.length > 0) {
      const event = pendingEvents.shift();
      if (!event) continue;
      window.umami.track(event.name, event.data);
   }
}

export function notifyUmamiReady() {
   flushPendingUmamiEvents();
}

export function trackUmamiEvent(
   name: UmamiEventName,
   data?: UmamiEventData,
) {
   if (!isBrowser()) return;

   if (window.umami) {
      window.umami.track(name, data);
      return;
   }

   if (pendingEvents.length >= MAX_PENDING_EVENTS) {
      pendingEvents.shift();
   }

   pendingEvents.push({ name, data });
}
