import { streamText, isStepCount, tool } from "ai";
import { NextRequest } from "next/server";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import {
   travelChatLibrary,
   travelPromptOptions,
} from "@/components/travel-designer/destination-library-spec";
import businessRules from "@/components/travel-designer/system-prompt.txt" with { type: "text" };
import { z } from "zod";
import { createServerClient } from "@/lib/supabase/server";
import { createCatalogTools } from "./catalog-tools";
import { Resend } from "resend";
import {
   flushLaminar,
   getTravelDesignerTelemetry,
   observeTravelDesignerChat,
} from "@/lib/observability/laminar";
import { describeError } from "@/lib/observability/describe-error";

export const runtime = "nodejs";
export const maxDuration = 60;

const DEFAULT_TRAVEL_DESIGNER_FROM_EMAIL = "travel-designer@chipi-chipi.com";
const DEFAULT_TRAVEL_DESIGNER_LEAD_EMAIL = "0peks0@proton.me";

// Tool para enviar emails via Resend API
const sendEmailTool = tool({
   description:
      "Send the Travel Designer handoff email to the configured business recipient via Resend.",
   inputSchema: z.object({
      subject: z.string().describe("Business email subject line"),
      html: z.string().optional().describe("Business email HTML body"),
      text: z.string().optional().describe("Business email plain text body"),
      travelerEmail: z
         .string()
         .email()
         .describe("Traveler email address collected in the handoff form"),
      travelerName: z
         .string()
         .describe("Traveler full name collected in the handoff form"),
      travelerConfirmationSubject: z
         .string()
         .describe("Confirmation email subject line for the traveler"),
      travelerConfirmationText: z
         .string()
         .describe(
            "Plain text confirmation email for the traveler with the requested itinerary summary",
         ),
      travelerConfirmationHtml: z
         .string()
         .optional()
         .describe(
            "Optional HTML confirmation email for the traveler with the requested itinerary summary",
         ),
   }),
   execute: async ({
      subject,
      html,
      text,
      travelerEmail,
      travelerName,
      travelerConfirmationSubject,
      travelerConfirmationText,
      travelerConfirmationHtml,
   }: {
      subject: string;
      html?: string;
      text?: string;
      travelerEmail: string;
      travelerName: string;
      travelerConfirmationSubject: string;
      travelerConfirmationText: string;
      travelerConfirmationHtml?: string;
   }) => {
      const resendApiKey = process.env.RESEND_API_KEY;

      if (!resendApiKey) {
         throw new Error("RESEND_API_KEY not configured");
      }

      const senderEmail =
         process.env.RESEND_FROM_EMAIL || DEFAULT_TRAVEL_DESIGNER_FROM_EMAIL;
      const recipientEmail =
         process.env.TRAVEL_DESIGNER_LEAD_EMAIL ||
         DEFAULT_TRAVEL_DESIGNER_LEAD_EMAIL;

      const resend = new Resend(resendApiKey);
      const emailBody = text || html;

      if (!emailBody) {
         throw new Error("Email body is required");
      }

      const { data: businessEmail, error: businessEmailError } =
         await resend.emails.send({
            from: senderEmail,
            to: recipientEmail,
            subject,
            ...(html ? { html } : { text: emailBody }),
         });

      if (businessEmailError) {
         console.error("[travel-designer] Business email failed", {
            name: businessEmailError.name,
            message: businessEmailError.message,
            statusCode: businessEmailError.statusCode,
         });
         throw new Error(
            `Business email failed: ${businessEmailError.message}`,
         );
      }

      console.info("[travel-designer] Business email sent", {
         id: businessEmail?.id,
         from: senderEmail,
         to: recipientEmail,
      });

      const confirmationBody = travelerConfirmationHtml || travelerConfirmationText;

      if (!confirmationBody) {
         throw new Error("Traveler confirmation email body is required");
      }

      const { data: travelerEmailResult, error: travelerEmailError } =
         await resend.emails.send({
            from: senderEmail,
            to: travelerEmail,
            subject: travelerConfirmationSubject,
            ...(travelerConfirmationHtml
               ? { html: travelerConfirmationHtml }
               : { text: travelerConfirmationText }),
         });

      if (travelerEmailError) {
         console.error("[travel-designer] Traveler confirmation email failed", {
            name: travelerEmailError.name,
            message: travelerEmailError.message,
            statusCode: travelerEmailError.statusCode,
            travelerEmail,
         });
         throw new Error(
            `Traveler confirmation email failed: ${travelerEmailError.message}`,
         );
      }

      console.info("[travel-designer] Traveler confirmation email sent", {
         id: travelerEmailResult?.id,
         from: senderEmail,
         to: travelerEmail,
         travelerName,
      });

      return {
         businessEmailId: businessEmail?.id,
         travelerEmailId: travelerEmailResult?.id,
      };
   },
});

// Prompt de componentes OpenUI generado dinámicamente desde la librería
const openUIPrompt = travelChatLibrary.prompt(travelPromptOptions);

// Combinar: reglas de negocio (system-prompt.txt, secciones 1-9, 11-13) + spec de componentes
const systemPrompt = `${businessRules}\n\n${openUIPrompt}`;

const encoder = new TextEncoder();

function logError(event: string, error: unknown) {
   console.error(`[travel-designer] ${event}`, describeError(error));
}

// Un espacio o salto de línea pegado junto al secreto invalida la cabecera
function readSecret(name: string) {
   return process.env[name]?.trim() || undefined;
}

function errorResponse(code: string, status: number) {
   return Response.json({ error: code }, { status });
}

function toOpenAISSE(id: string, content: string): Uint8Array {
   const payload = {
      id,
      object: "chat.completion.chunk",
      choices: [{ index: 0, delta: { content }, finish_reason: null }],
   };
   return encoder.encode(`data: ${JSON.stringify(payload)}\n\n`);
}

function endOfOpenAISSE(id: string): Uint8Array {
   const payload = {
      id,
      object: "chat.completion.chunk",
      choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
   };
   return encoder.encode(
      `data: ${JSON.stringify(payload)}\n\ndata: [DONE]\n\n`,
   );
}

export async function POST(req: NextRequest) {
   const openRouterApiKey = readSecret("OPENROUTER_API_KEY");

   if (!openRouterApiKey) {
      logError(
         "Chat unavailable",
         new Error("OPENROUTER_API_KEY is not configured"),
      );
      return errorResponse("chat_unavailable", 503);
   }

   try {
      const { messages, threadId, travelDesignerSessionId } = await req.json();

      // Combinar las consultas del catálogo con el envío de correo (Resend)
      const tools = {
         ...createCatalogTools(await createServerClient()),
         send_email: sendEmailTool,
      };

      const id = `chatcmpl-${Date.now()}`;

      const aiModel =
         process.env.OPENROUTER_MODEL || "google/gemini-3.1-flash-lite-preview";
      const sessionId =
         typeof travelDesignerSessionId === "string" && travelDesignerSessionId
            ? travelDesignerSessionId
            : typeof threadId === "string" && threadId !== "ephemeral"
              ? `td_${threadId}`
              : id;
      const messageCount = Array.isArray(messages) ? messages.length : 0;
      const telemetry = getTravelDesignerTelemetry({
         model: aiModel,
         sessionId,
         messageCount,
      });
      const openrouter = createOpenRouter({ apiKey: openRouterApiKey });
      const abortController = new AbortController();

      const result = streamText({
         model: openrouter(aiModel),
         instructions: systemPrompt,
         providerOptions: {
            openrouter: {
               reasoning: {
                  effort: "high", // 'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh'
                  enabled: true,
               },
            },
         },
         messages,
         tools,
         ...telemetry,
         stopWhen: isStepCount(10),
         abortSignal: abortController.signal,
         // El fallo se registra una vez al leer el stream. El valor por defecto
         // imprime el error entero, con la conversación dentro.
         onError: () => {},
      });

      const stream = new ReadableStream({
         async start(controller) {
            let failure: unknown;
            let answered = false;

            try {
               await observeTravelDesignerChat(
                  {
                     model: aiModel,
                     sessionId,
                     messageCount,
                  },
                  async () => {
                     for await (const chunk of result.stream) {
                        // El AI SDK entrega los fallos del modelo como un chunk
                        // más: si se ignora, el visitante recibe una respuesta vacía
                        if (chunk.type === "error") throw chunk.error;

                        if (chunk.type === "text-delta" && chunk.text) {
                           controller.enqueue(toOpenAISSE(id, chunk.text));
                           answered = true;
                        }
                     }

                     if (!answered) {
                        throw new Error("The model finished without any text");
                     }
                  },
               );
            } catch (error) {
               failure = error;
            }

            try {
               await flushLaminar();
            } catch (error) {
               logError("Telemetry flush failed", error);
            }

            // El visitante detuvo la respuesta o cerró la página
            if (abortController.signal.aborted) return;

            // Sin el cierre "stop" el navegador sabe que la respuesta falló.
            // controller.error() no sirve aquí: en Cloudflare Workers cuelga la
            // petición y llena el registro de errores ajenos al motivo real.
            if (failure) {
               logError(`Chat stream failed (${aiModel})`, failure);
            } else {
               controller.enqueue(endOfOpenAISSE(id));
            }

            controller.close();
         },
         cancel() {
            abortController.abort();
         },
      });

      return new Response(stream, {
         headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-transform",
            Connection: "keep-alive",
         },
      });
   } catch (error) {
      logError("Chat request failed", error);
      return errorResponse("chat_failed", 500);
   }
}
