import { readFileSync } from "fs";
import { join } from "path";
import { streamText, stepCountIs, tool } from "ai";
import { createMCPClient } from "@ai-sdk/mcp";
import { NextRequest } from "next/server";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { travelChatLibrary, travelPromptOptions } from "@/components/travel-designer/destination-library-spec";
import { z } from "zod";

export const maxDuration = 60;

// Tool para enviar emails via Resend API
const sendEmailTool = tool({
   description: "Send an email using Resend. Use this when the user wants to send an email.",
   inputSchema: z.object({
      to: z.string().describe("Recipient email address"),
      subject: z.string().describe("Email subject line"),
      html: z.string().optional().describe("HTML email body"),
      text: z.string().optional().describe("Plain text email body"),
   }),
   execute: async ({ to, subject, html, text }: { to: string; subject: string; html?: string; text?: string }) => {
      const resendApiKey = process.env.RESEND_API_KEY;

      if (!resendApiKey) {
         throw new Error("RESEND_API_KEY not configured");
      }

      const senderEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";

      const response = await fetch("https://api.resend.com/emails", {
         method: "POST",
         headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
         },
         body: JSON.stringify({
            from: senderEmail,
            to,
            subject,
            html,
            text,
         }),
      });

      if (!response.ok) {
         const error = await response.json().catch(() => ({ message: "Unknown error" }));
         throw new Error(error.message || `Resend API error: ${response.status}`);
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
      console.log("✅ 1. Request recibido, mensajes:", messages.length);

      mcpClient = await createMCPClient({
         transport: {
            type: "http",
            url: `https://mcp.supabase.com/mcp?project_ref=${process.env.SUPABASE_PROJECT_REF}&read_only=true`,
            headers: {
               Authorization: `Bearer ${process.env.SUPABASE_ACCESS_TOKEN}`,
            },
         },
      });
      console.log("✅ 2. MCP client creado");

      const mcpTools = await mcpClient.tools();
      console.log("✅ 3. MCP tools obtenidos:", Object.keys(mcpTools));

      // Combinar tools de MCP con tools custom (Resend)
      const tools = {
         ...mcpTools,
         send_email: sendEmailTool,
      };
      console.log("✅ 3.1. Tools combined:", Object.keys(tools));

      const id = `chatcmpl-${Date.now()}`;

      const result = streamText({
         model: openrouter("google/gemini-3.1-flash-lite-preview"),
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
         onFinish: async ({ finishReason, usage }) => {
            console.log("✅ 5. onFinish:", finishReason, usage);
            await mcpClient?.close();
         },
      });

      const stream = new ReadableStream({
         async start(controller) {
            try {
               for await (const chunk of result.fullStream) {
                  console.log("📦 chunk:", chunk.type); // ← clave para ver qué llega
                  const encoded = chunkToOpenAISSE(chunk, id);
                  if (encoded) controller.enqueue(encoded);
               }
               console.log("✅ 4. Stream terminó");
            } catch (err) {
               console.error("❌ Stream error:", err);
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
      console.error("❌ Error en POST:", err);
      await mcpClient?.close();
      const message = err instanceof Error ? err.message : "Unknown error";
      return new Response(JSON.stringify({ error: message }), {
         status: 500,
         headers: { "Content-Type": "application/json" },
      });
   }
}