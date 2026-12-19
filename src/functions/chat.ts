import { createServerFn } from "@tanstack/react-start";
import Groq from "groq-sdk";
import { buildChatbotSystemPrompt } from "../data/profile";

export type ChatHistoryTurn = {
  role: "user" | "assistant";
  content: string;
};

type ChatRequestPayload = {
  message: string;
  history?: ChatHistoryTurn[];
  sessionId?: string;
};

const MAX_MESSAGE_CHARS = 600;
const MAX_HISTORY_TURNS = 10;
const MAX_TURN_CHARS = 1200;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 25;

// In-memory sliding window limiter (best-effort on serverless/local)
const sessionRequestLog = new Map<string, number[]>();

function isRateLimited(sessionKey: string): boolean {
  const now = Date.now();
  const timestamps = (sessionRequestLog.get(sessionKey) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );

  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    sessionRequestLog.set(sessionKey, timestamps);
    return true;
  }

  timestamps.push(now);
  sessionRequestLog.set(sessionKey, timestamps);

  // Prevent unbounded memory growth
  if (sessionRequestLog.size > 500) {
    const oldestKey = sessionRequestLog.keys().next().value;
    if (oldestKey) sessionRequestLog.delete(oldestKey);
  }

  return false;
}

export const chatWithMegaBot = createServerFn({ method: "POST" })
  .validator((d: ChatRequestPayload) => {
    const rawMessage = typeof d?.message === "string" ? d.message.trim() : "";
    const message = rawMessage.slice(0, MAX_MESSAGE_CHARS);

    const rawHistory = Array.isArray(d?.history) ? d.history : [];
    const history: ChatHistoryTurn[] = rawHistory
      .filter(
        (turn): turn is ChatHistoryTurn =>
          (turn?.role === "user" || turn?.role === "assistant") &&
          typeof turn?.content === "string" &&
          turn.content.trim().length > 0
      )
      .slice(-MAX_HISTORY_TURNS)
      .map((turn) => ({
        role: turn.role,
        content: turn.content.trim().slice(0, MAX_TURN_CHARS),
      }));

    const sessionId =
      typeof d?.sessionId === "string" && d.sessionId.trim().length > 0
        ? d.sessionId.trim().slice(0, 64)
        : "anonymous";

    return { message, history, sessionId };
  })
  .handler(async ({ data }) => {
    if (!data.message) {
      return { text: "Please enter a question about Mega Varshan's work, skills, or experience." };
    }

    if (isRateLimited(data.sessionId)) {
      return {
        text: "You've reached the temporary message limit for this session. Please wait a few minutes or reach out directly via the Contact section.",
        rateLimited: true,
      };
    }

    // Use bracket notation to prevent Vite/Nitro from statically replacing this with "undefined" during build
    let apiKey = process.env["GROQ_API_KEY"];
    if (apiKey === "undefined" || apiKey === "null") {
      apiKey = undefined;
    }

    if (!apiKey) {
      return {
        text: "I'm currently disconnected from my neural core! Please set `GROQ_API_KEY` in your environment variables to bring me online.",
      };
    }

    const groq = new Groq({ apiKey });
    const systemPrompt = buildChatbotSystemPrompt();

    try {
      const response = await groq.chat.completions.create({
        model: "openai/gpt-oss-120b",
        temperature: 0.4,
        max_tokens: 360,
        messages: [
          { role: "system", content: systemPrompt },
          ...data.history,
          { role: "user", content: data.message },
        ],
      });

      const content = response.choices[0]?.message?.content?.trim();
      return { text: content || "I couldn't generate a response just now. Could you try rephrasing that?" };
    } catch (error) {
      console.error("Groq API Error:", error);
      return {
        text: "My neural pathways are experiencing temporary interference. Please try again in a moment.",
      };
    }
  });
