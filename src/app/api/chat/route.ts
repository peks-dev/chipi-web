import { readFileSync } from "fs";
import { join } from "path";
import { streamText, stepCountIs, tool } from "ai";
import { createMCPClient } from "@ai-sdk/mcp";
import { NextRequest } from "next/server";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import {
   travelChatLibrary,
   travelPromptOptions,
} from "@/components/travel-designer/destination-library-spec";
import { z } from "zod";

export const maxDuration = 60;

const DEFAULT_TRAVEL_DESIGNER_FROM_EMAIL = "travel-designer@chipi-chipi.com";
const DEFAULT_TRAVEL_DESIGNER_LEAD_EMAIL = "0peks0@proton.me";

// Tool para enviar emails via Resend API
const sendEmailTool = tool({
   description:
      "Send the Travel Designer handoff email to the configured business recipient via Resend.",
   inputSchema: z.object({
      subject: z.string().describe("Email subject line"),
      html: z.string().optional().describe("HTML email body"),
      text: z.string().optional().describe("Plain text email body"),
   }),
   execute: async ({
      subject,
      html,
      text,
   }: {
      subject: string;
      html?: string;
      text?: string;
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

      const response = await fetch("https://api.resend.com/emails", {
         method: "POST",
         headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
         },
         body: JSON.stringify({
            from: senderEmail,
            to: recipientEmail,
            subject,
            html,
            text,
         }),
      });

      if (!response.ok) {
         const error = await response
            .json()
            .catch(() => ({ message: "Unknown error" }));
         throw new Error(
            error.message || `Resend API error: ${response.status}`,
         );
      }

      return await response.json();
   },
});

// Reglas de negocio del Travel Designer (secciones 1-9, 11-13)
const businessRules = readFileSync(
   join(process.cwd(), "src/components/travel-designer/system-prompt.txt"),
   "utf-8",
);

// Prompt de componentes OpenUI generado dinámicamente desde la librería
const openUIPrompt = travelChatLibrary.prompt(travelPromptOptions);

// Combinar: reglas de negocio + spec de componentes
const systemPrompt = `${businessRules}\n\n${openUIPrompt}`;

const encoder = new TextEncoder();

function chunkToOpenAISSE(chunk: unknown, id: string): Uint8Array | null {
   const c = chunk as { type: string; text?: string; finishReason?: string };

   if (c.type === "text-delta" && c.text != null) {
      const payload = {
         id,
         object: "chat.completion.chunk",
         choices: [
            { index: 0, delta: { content: c.text }, finish_reason: null },
         ],
      };
      return encoder.encode(`data: ${JSON.stringify(payload)}\n\n`);
   }

   if (c.type === "finish") {
      const payload = {
         id,
         object: "chat.completion.chunk",
         choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
      };
      return encoder.encode(
         `data: ${JSON.stringify(payload)}\n\ndata: [DONE]\n\n`,
      );
   }

   return null;
}

export async function POST(req: NextRequest) {
   let mcpClient: Awaited<ReturnType<typeof createMCPClient>> | undefined;
   const openrouter = createOpenRouter({
      apiKey: process.env.OPENROUTER_API_KEY,
   });

   try {
      const { messages } = await req.json();

      mcpClient = await createMCPClient({
         transport: {
            type: "http",
            url: `https://mcp.supabase.com/mcp?project_ref=${process.env.SUPABASE_PROJECT_REF}&read_only=true`,
            headers: {
               Authorization: `Bearer ${process.env.SUPABASE_ACCESS_TOKEN}`,
            },
         },
      });

      const mcpTools = await mcpClient.tools();

      // Combinar tools de MCP con tools custom (Resend)
      const tools = {
         ...mcpTools,
         send_email: sendEmailTool,
      };

      const id = `chatcmpl-${Date.now()}`;

      const aiModel =
         process.env.OPENROUTER_MODEL || "google/gemini-3.1-flash-lite-preview";

      const result = streamText({
         model: openrouter(aiModel),
         system: systemPrompt,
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
         stopWhen: stepCountIs(10),
         onFinish: async () => {
            await mcpClient?.close();
         },
      });

      const stream = new ReadableStream({
         async start(controller) {
            try {
               for await (const chunk of result.fullStream) {
                  const encoded = chunkToOpenAISSE(chunk, id);
                  if (encoded) controller.enqueue(encoded);
               }
            } catch {
            } finally {
               controller.close();
            }
         },
      });

      return new Response(stream, {
         headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-transform",
            Connection: "keep-alive",
         },
      });
   } catch (err) {
      await mcpClient?.close();
      const message = err instanceof Error ? err.message : "Unknown error";
      return new Response(JSON.stringify({ error: message }), {
         status: 500,
         headers: { "Content-Type": "application/json" },
      });
   }
}
