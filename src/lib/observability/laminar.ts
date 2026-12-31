import { Laminar, observe, registerAiSdkTelemetry } from "@lmnr-ai/lmnr";

const DISABLED_VALUES = new Set(["0", "false", "off"]);

function getEnvironmentName() {
   return process.env.VERCEL_ENV ?? process.env.NODE_ENV ?? "development";
}

function isLaminarEnabled() {
   const enabled = process.env.LMNR_ENABLED?.toLowerCase();
   return !DISABLED_VALUES.has(enabled ?? "") && Boolean(process.env.LMNR_PROJECT_API_KEY);
}

// El AI SDK 7 guarda las integraciones en globalThis y no quita duplicados,
// así que se registra una sola vez aunque el módulo se vuelva a evaluar
const globalForLaminar = globalThis as typeof globalThis & {
   __chipiLaminarTelemetryRegistered?: boolean;
};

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

   if (
      Laminar.initialized() &&
      !globalForLaminar.__chipiLaminarTelemetryRegistered
   ) {
      registerAiSdkTelemetry();
      globalForLaminar.__chipiLaminarTelemetryRegistered = true;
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

   // El AI SDK solo envía a la telemetría las claves de runtimeContext que se
   // listan en includeRuntimeContext
   return {
      runtimeContext: getTravelDesignerMetadata(params),
      telemetry: {
         functionId: "travel-designer.chat",
         includeRuntimeContext: {
            app: true,
            feature: true,
            provider: true,
            model: true,
            sessionId: true,
            messageCount: true,
            environment: true,
            route: true,
         },
      },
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
