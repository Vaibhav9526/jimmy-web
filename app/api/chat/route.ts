import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MODEL = process.env.GEMINI_MODEL ?? "gemini-3.5-flash-lite";
const MAX_MESSAGES = 40;
const MAX_TEXT = 4000;

type Turn = { role: "user" | "model"; text: string };

function parse(body: unknown): { name: string; instructions: string; turns: Turn[] } | null {
  if (typeof body !== "object" || body === null) return null;
  const { name, instructions, messages } = body as Record<string, unknown>;
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_MESSAGES) return null;
  const turns: Turn[] = [];
  for (const message of messages) {
    const { role, text } = (message ?? {}) as Record<string, unknown>;
    if ((role !== "user" && role !== "model") || typeof text !== "string" || text.length > MAX_TEXT) return null;
    turns.push({ role, text });
  }
  if (turns.at(-1)?.role !== "user") return null;
  return {
    name: typeof name === "string" ? name.slice(0, 40) : "Assistant",
    instructions: typeof instructions === "string" ? instructions.slice(0, 1000) : "",
    turns,
  };
}

/** Sends the conversation to Gemini. The API key stays on the server and is never returned. */
export async function POST(request: Request) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    return NextResponse.json(
      { error: "The server has no GEMINI_API_KEY. Add one in .env.local, or in the Netlify environment." },
      { status: 500 },
    );
  }
  const input = parse(await request.json().catch(() => null));
  if (!input) return NextResponse.json({ error: "That message could not be read." }, { status: 400 });

  const system = [
    `You are ${input.name}, an AI agent in the Jimmy workspace. Reply helpfully and concisely.`,
    input.instructions && `Your instructions from the user: ${input.instructions}`,
  ]
    .filter(Boolean)
    .join("\n");

  let upstream: Response;
  try {
    upstream = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: input.turns.map((turn) => ({ role: turn.role, parts: [{ text: turn.text }] })),
      }),
      signal: AbortSignal.timeout(30_000),
      cache: "no-store",
    });
  } catch {
    return NextResponse.json({ error: "Could not reach Gemini. Try again." }, { status: 502 });
  }

  const data = (await upstream.json().catch(() => null)) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
    error?: { message?: string };
  } | null;
  if (!upstream.ok) {
    return NextResponse.json(
      { error: data?.error?.message ?? `Gemini answered with status ${upstream.status}.` },
      { status: 502 },
    );
  }
  const reply = data?.candidates?.[0]?.content?.parts?.map((part) => part.text ?? "").join("").trim();
  if (!reply) return NextResponse.json({ error: "Gemini returned no text." }, { status: 502 });
  return NextResponse.json({ reply });
}
