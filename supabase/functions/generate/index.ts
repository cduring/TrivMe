import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

const MODEL_NAME = "gemini-2.5-flash-lite";
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent`;
const MAX_PROMPT_LENGTH = 2000;

// Keep in step with CATEGORIES in src/utils/constants.js
const CATEGORIES = [
  "General Knowledge",
  "Science & Nature",
  "History",
  "Geography",
  "Entertainment",
  "Sports",
  "Art & Literature",
  "Technology",
  "Music",
  "Movies",
  "Television",
  "Politics",
  "Celebrities",
  "Animals",
  "Video Games",
];

const gameSchema = {
  type: "OBJECT",
  properties: {
    title: {
      type: "STRING",
      description: "The title of the trivia game. Should be exciting.",
    },
    description: {
      type: "STRING",
      description: "A description of the game's topic.",
    },
    category: {
      type: "STRING",
      enum: CATEGORIES,
      description: "The category that the game fits into the best.",
    },
    questions: {
      type: "ARRAY",
      description: "A list of trivia questions.",
      items: {
        type: "OBJECT",
        properties: {
          text: { type: "STRING", description: "The question text." },
          options: {
            type: "ARRAY",
            items: { type: "STRING" },
            minItems: 4,
            maxItems: 4,
            description: "A list of 4 multiple choice options.",
          },
          answer: {
            type: "INTEGER",
            description:
              "The index of the correct answer from the options [0, 1, 2 or 3].",
          },
        },
        required: ["text", "options", "answer"],
      },
    },
  },
  required: ["title", "description", "category", "questions"],
};

function buildPrompt(text: string) {
  return `
    Generate a trivia game based on the following topic or request:
    "${text}"

    Ensure the questions are engaging and cover different aspects of the topic.
    The game should have the specified number of questions. Do 5 if not specified.
    Each question must have 4 options and one correct answer.
    `;
}

function respond(body: unknown, status = 200) {
  return Response.json(body, { status, headers: corsHeaders });
}

// The public anon key can pass the platform's own check, so look for a real user
async function isLoggedIn(req: Request) {
  const token = req.headers.get("Authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return false;

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_ANON_KEY")!,
  );
  const { data, error } = await supabase.auth.getUser(token);

  return !error && !!data.user;
}

async function generateGame(text: string) {
  const apiKey = Deno.env.get("GEMINI_API_KEY");
  if (!apiKey) throw new Error("GEMINI_API_KEY is not set");

  const res = await fetch(GEMINI_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
    body: JSON.stringify({
      contents: [{ parts: [{ text: buildPrompt(text) }] }],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: gameSchema,
      },
    }),
  });

  if (!res.ok) throw new Error(`Gemini ${res.status}: ${await res.text()}`);

  const result = await res.json();
  const parts = result.candidates?.[0]?.content?.parts ?? [];
  const json = parts.map((part: { text?: string }) => part.text ?? "").join("");

  return JSON.parse(json);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  if (req.method !== "POST") {
    return respond({ error: "Method not allowed" }, 405);
  }

  try {
    if (!(await isLoggedIn(req))) {
      return respond({ error: "Log in to write a show" }, 401);
    }

    const body = await req.json().catch(() => null);
    const text = typeof body?.text === "string" ? body.text.trim() : "";
    if (!text || text.length > MAX_PROMPT_LENGTH) {
      return respond(
        { error: `Topic must be 1 to ${MAX_PROMPT_LENGTH} characters` },
        400,
      );
    }

    return respond(await generateGame(text));
  } catch (err) {
    console.error(err);
    return respond({ error: "Failed to generate game" }, 502);
  }
});
