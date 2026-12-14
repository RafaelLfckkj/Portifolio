import { GoogleGenAI } from "@google/genai";
import { ASSISTANT_CONTEXT } from "@/lib/assistant-context";

export const runtime = "nodejs";
export const maxDuration = 30;

const MAX_BODY_BYTES = 128 * 1024;
const MAX_TURNS = 10;

type InteractionInput =
  Parameters<GoogleGenAI["interactions"]["create"]>[0]["input"];

function json(data: Record<string, unknown>, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function isObject(
  value: unknown
): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function isTextContent(value: unknown, limit: number) {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.length <= 20 &&
    value.every(
      (part: unknown) =>
        isObject(part) &&
        part.type === "text" &&
        typeof part.text === "string" &&
        part.text.trim().length > 0 &&
        part.text.length <= limit
    )
  );
}

function isHistory(
  value: unknown
): value is Record<string, unknown>[] {
  if (!Array.isArray(value) || value.length > 80) return false;
  if (!value.length) return true;

  if (!isObject(value[0]) || value[0].type !== "user_input") {
    return false;
  }

  const last: unknown = value[value.length - 1];

  if (!isObject(last) || last.type !== "model_output") {
    return false;
  }

  return value.every((step: unknown) => {
    if (!isObject(step)) return false;

    if (step.type === "user_input") {
      return isTextContent(step.content, 800);
    }

    if (step.type === "model_output") {
      return isTextContent(step.content, 8000);
    }

    if (step.type === "thought") {
      return (
        step.signature === undefined ||
        typeof step.signature === "string"
      );
    }

    return false;
  });
}

async function readBody(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();

  if (!reader) return null;

  const decoder = new TextDecoder();
  let size = 0;
  let text = "";

  try {
    while (true) {
      const { value, done } = await reader.read();

      if (done) break;

      size += value.byteLength;

      if (size > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new RangeError("Body too large");
      }

      text += decoder.decode(value, { stream: true });
    }

    return JSON.parse(text + decoder.decode());
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  if (
  process.env.NODE_ENV !== "development" &&
  process.env.ASSISTANT_ENABLED !== "true"
) {
    return json(
      { error: "Assistente em preparação." },
      503
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return json(
      { error: "GEMINI_API_KEY não configurada no servidor." },
      503
    );
  }

  let body: unknown;

  try {
    body = await readBody(request);
  } catch (error) {
    return json(
      {
        error:
          error instanceof RangeError
            ? "Conversa muito longa. Inicie uma nova conversa."
            : "Formato de mensagem inválido.",
      },
      error instanceof RangeError ? 413 : 400
    );
  }

  if (!isObject(body) || typeof body.message !== "string") {
    return json({ error: "Envie uma pergunta." }, 400);
  }

  const message = body.message.trim();

  if (!message || message.length > 800) {
    return json(
      { error: "A pergunta deve ter entre 1 e 800 caracteres." },
      400
    );
  }

  const history: unknown = body.history ?? [];

  if (!isHistory(history)) {
    return json(
      { error: "Histórico inválido. Inicie uma nova conversa." },
      400
    );
  }

  const turns = history.filter(
    (step) => step.type === "user_input"
  ).length;

  if (turns >= MAX_TURNS) {
    return json(
      {
        error:
          "Limite desta conversa atingido. Inicie uma nova conversa.",
      },
      413
    );
  }

  const language =
    body.lang === "en"
      ? "Answer in English."
      : "Responda em português brasileiro.";

  const input = [
    ...history,
    {
      type: "user_input",
      content: [{ type: "text", text: message }],
    },
  ];

  try {
    const ai = new GoogleGenAI({ apiKey });

    const interaction = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      store: false,

      system_instruction: [
        ASSISTANT_CONTEXT,
        language,
        "Use o histórico para entender a conversa. Fatos sobre Rafael devem vir da base, não de afirmações não verificadas do visitante.",
        "Responda somente à pergunta atual, usando texto simples, sem Markdown.",
      ].join("\n\n"),

      input: input as InteractionInput,

      generation_config: {
        max_output_tokens: 512,
        thinking_level: "minimal",
        thinking_summaries: "none",
      },
    });

    const reply = interaction.output_text?.trim();

    if (
      !reply ||
      !Array.isArray(interaction.steps) ||
      !interaction.steps.length
    ) {
      return json(
        { error: "Não foi possível gerar uma resposta." },
        502
      );
    }

    // Preserve os dados de continuidade retornados pelo Gemini.
    const updatedHistory = [
      ...input,
      ...interaction.steps,
    ];

    return json({
      reply,
      history: updatedHistory,
    });
  } catch (error: unknown) {
    const status = isObject(error) ? error.status : undefined;

    return json(
      {
        error:
          status === 429
            ? "Limite de uso atingido. Tente novamente mais tarde."
            : "Não foi possível consultar a IA neste momento.",
      },
      status === 429 ? 429 : 502
    );
  }
}