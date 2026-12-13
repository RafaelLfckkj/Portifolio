import { GoogleGenAI } from "@google/genai";
import { ASSISTANT_CONTEXT } from "@/lib/assistant-context";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(request: Request) {
  // Primeiro teste: disponível somente com npm run dev.
  if (process.env.NODE_ENV !== "development") {
    return Response.json(
      { error: "Assistente em preparação." },
      { status: 503 },
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return Response.json(
      { error: "GEMINI_API_KEY não configurada no servidor." },
      { status: 503 },
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Formato de mensagem inválido." },
      { status: 400 },
    );
  }

  if (
    typeof body !== "object" ||
    body === null ||
    !("message" in body) ||
    typeof body.message !== "string"
  ) {
    return Response.json({ error: "Envie uma pergunta." }, { status: 400 });
  }

  const message = body.message.trim();

  if (!message || message.length > 800) {
    return Response.json(
      { error: "A pergunta deve ter entre 1 e 800 caracteres." },
      { status: 400 },
    );
  }

  const language =
    "lang" in body && body.lang === "en"
      ? "Answer in English."
      : "Responda em português brasileiro.";

  try {
    const ai = new GoogleGenAI({ apiKey });

    const interaction = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      store: false,
      system_instruction: `${ASSISTANT_CONTEXT}\n\n${language}`,
      input: message,
      generation_config: {
        max_output_tokens: 512,
        thinking_level: "minimal",
      },
    });

    const reply = interaction.output_text?.trim();

    if (!reply) {
      return Response.json(
        { error: "Não foi possível gerar uma resposta." },
        { status: 502 },
      );
    }

    return Response.json(
      { reply },
      {
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store",
        },
      },
    );
  } catch (error: unknown) {
    const status =
      typeof error === "object" && error !== null && "status" in error
        ? error.status
        : undefined;

    return Response.json(
      {
        error:
          status === 429
            ? "Limite de uso atingido. Tente novamente mais tarde."
            : "Não foi possível consultar a IA neste momento.",
      },
      { status: status === 429 ? 429 : 502 },
    );
  }
}
