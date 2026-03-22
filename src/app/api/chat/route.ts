import { readFileSync } from "fs";
import { join } from "path";

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

type ChatRequestBody = {
   model?: string;
   messages?: unknown;
   stream?: boolean;
   [key: string]: unknown;
};

const DEFAULT_MODEL = "anthropic/claude-3-5-sonnet-20241022";
const SYSTEM_PROMPT = readFileSync(
   join(process.cwd(), "src/components/travel-designer/system-prompt.txt"),
   "utf-8",
);

const getEnv = (key: string, fallback?: string) => {
   const value = process.env[key];
   return value && value.length > 0 ? value : fallback;
};

export async function POST(req: Request) {
   if (!process.env.OPENROUTER_API_KEY) {
      return Response.json(
         { error: "Missing OPENROUTER_API_KEY environment variable" },
         { status: 500 },
      );
   }

   let requestBody: ChatRequestBody;
   try {
      requestBody = (await req.json()) as ChatRequestBody;
   } catch (error) {
      return Response.json({ error: "Invalid JSON body" }, { status: 400 });
   }

   const messages = Array.isArray(requestBody.messages)
      ? requestBody.messages
      : [];
   const messagesWithSystem = [
      { role: "system", content: SYSTEM_PROMPT },
      ...messages,
   ];

   const payload: ChatRequestBody = {
      ...requestBody,
      model: requestBody?.model ?? getEnv("OPENROUTER_MODEL", DEFAULT_MODEL),
      messages: messagesWithSystem,
      stream: true,
   };

   try {
      const upstreamResponse = await fetch(OPENROUTER_URL, {
         method: "POST",
         headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
            "HTTP-Referer": getEnv(
               "OPENROUTER_REFERER",
               "http://localhost:3000",
            )!,
            "X-Title": getEnv("OPENROUTER_TITLE", "chipi-web")!,
         },
         body: JSON.stringify(payload),
         cache: "no-store",
         signal: req.signal,
      });

      if (!upstreamResponse.ok && !upstreamResponse.body) {
         const errorText = await upstreamResponse.text();
         return Response.json(
            { error: "OpenRouter request failed", details: errorText },
            { status: upstreamResponse.status },
         );
      }

      const headers = new Headers();
      headers.set(
         "Content-Type",
         upstreamResponse.headers.get("content-type") ?? "text/event-stream",
      );
      headers.set("Cache-Control", "no-cache, no-transform");
      headers.set("Connection", "keep-alive");
      headers.set("X-Accel-Buffering", "no");

      return new Response(upstreamResponse.body, {
         status: upstreamResponse.status,
         statusText: upstreamResponse.statusText,
         headers,
      });
   } catch (error) {
      console.error("OpenRouter proxy error", error);
      return Response.json(
         { error: "Failed to connect to OpenRouter" },
         { status: 500 },
      );
   }
}
