import { getTracer, Laminar, observe } from "@lmnr-ai/lmnr";

const DISABLED_VALUES = new Set(["0", "false", "off"]);

function getEnvironmentName() {
   return process.env.VERCEL_ENV ?? process.env.NODE_ENV ?? "development";
}

function isLaminarEnabled() {
   const enabled = process.env.LMNR_ENABLED?.toLowerCase();
   return !DISABLED_VALUES.has(enabled ?? "") && Boolean(process.env.LMNR_PROJECT_API_KEY);
}

export function initializeLaminar() {
   if (!isLaminarEnabled()) return false;

   if (!Laminar.initialized()) {
      Laminar.initialize({
         projectApiKey: process.env.LMNR_PROJECT_API_KEY,
         // The default gRPC exporter needs an HTTP/2 client, which Cloudflare Workers lack.
         forceHttp: true,
         metadata: {
            app: "chipi-web",
            environment: getEnvironmentName(),
         },
      });
   }

   return Laminar.initialized();
}

type TravelDesignerTelemetryParams = {
   model: string;
   sessionId: string;
   messageCount: number;
};

function getTravelDesignerMetadata({
   model,
   sessionId,
   messageCount,
}: TravelDesignerTelemetryParams) {
   return {
      app: "chipi-web",
      feature: "travel-designer",
      provider: "openrouter",
      model,
      sessionId,
      messageCount,
      environment: getEnvironmentName(),
      route: "/api/chat",
   };
}

export function getTravelDesignerTelemetry(params: TravelDesignerTelemetryParams) {
   if (!initializeLaminar()) return undefined;

   return {
      isEnabled: true,
      tracer: getTracer(),
      functionId: "travel-designer.chat",
      metadata: getTravelDesignerMetadata(params),
   };
}

export async function observeTravelDesignerChat<T>(
   params: TravelDesignerTelemetryParams,
   fn: () => Promise<T>,
) {
   if (!initializeLaminar()) return fn();

   return observe(
      {
         name: "POST /api/chat travel-designer",
         sessionId: params.sessionId,
         metadata: getTravelDesignerMetadata(params),
         tags: ["travel-designer", "chat", "openrouter"],
      },
      fn,
   );
}

export async function flushLaminar() {
   if (!Laminar.initialized()) return;
   await Laminar.flush();
}
