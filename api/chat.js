/*
  POST /api/chat  (Vercel Serverless Function)

  Keeps AI keys on the server. The model provider is set with environment
  variables, so you can switch providers without changing code.

  Environment variables (Vercel > Project > Settings > Environment Variables):
    AI_PROVIDER     "openai" (any OpenAI-compatible API) or "anthropic"
    AI_API_KEY      Secret key for the provider. Never prefix with VITE_.
    AI_MODEL        Model name, e.g. "gpt-4o-mini", "llama-3.1-8b-instant",
                    "claude-haiku-4-5"
    AI_BASE_URL     Optional. For OpenAI-compatible providers, e.g.
                    https://api.groq.com/openai/v1
                    https://openrouter.ai/api/v1
                    http://localhost:11434/v1  (Ollama, local dev)
                    Defaults to https://api.openai.com/v1
    ALLOWED_ORIGINS Optional. Comma-separated list of sites allowed to call
                    this endpoint, e.g. https://pavepro.com.ng

  If AI_API_KEY or AI_MODEL is missing, or the provider fails, the route
  responds with { fallback: true } and the website answers from its built-in
  FAQ assistant instead.
*/

import { buildSystemPrompt } from "../src/data/chatbotKnowledge.js";

const WHATSAPP_TOKEN = "[[WHATSAPP]]";
const MAX_MESSAGES = 10;
const MAX_CHARS = 600;

// Basic per-instance rate limit: 20 requests per minute per IP.
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 20;
}

function cleanMessages(input) {
  if (!Array.isArray(input)) return null;
  const msgs = input
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }))
    .slice(-MAX_MESSAGES);
  // Providers expect the conversation to start with a user turn
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  return msgs.length && msgs[msgs.length - 1].role === "user" ? msgs : null;
}

async function callOpenAICompatible({ apiKey, model, baseUrl, system, messages }) {
  const res = await fetch(`${baseUrl.replace(/\/$/, "")}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      max_tokens: 350,
      messages: [{ role: "system", content: system }, ...messages],
    }),
  });
  if (!res.ok) throw new Error(`Provider error ${res.status}`);
  const data = await res.json();
  return data?.choices?.[0]?.message?.content?.trim();
}

async function callAnthropic({ apiKey, model, baseUrl, system, messages }) {
  const res = await fetch(`${(baseUrl || "https://api.anthropic.com").replace(/\/$/, "")}/v1/messages`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({ model, max_tokens: 350, temperature: 0.2, system, messages }),
  });
  if (!res.ok) throw new Error(`Provider error ${res.status}`);
  const data = await res.json();
  return data?.content?.find((b) => b.type === "text")?.text?.trim();
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  const allowed = (process.env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const origin = req.headers.origin;
  if (allowed.length && origin && !allowed.includes(origin)) {
    return res.status(403).json({ error: "Origin not allowed" });
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.AI_API_KEY;
  const model = process.env.AI_MODEL;
  if (!apiKey || !model) {
    // 200 (not an error status) so browsers don't log console errors
    return res.status(200).json({ fallback: true, reason: "not-configured" });
  }

  const ip = (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return res.status(429).json({
      reply: "You're sending messages quite quickly. Please wait a moment, or chat with our team on WhatsApp.",
      showWhatsApp: true,
    });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      body = null;
    }
  }
  const messages = cleanMessages(body?.messages);
  if (!messages) return res.status(400).json({ error: "Invalid messages" });

  const provider = (process.env.AI_PROVIDER || "openai").toLowerCase();
  const args = {
    apiKey,
    model,
    baseUrl: process.env.AI_BASE_URL || (provider === "anthropic" ? undefined : "https://api.openai.com/v1"),
    system: buildSystemPrompt(),
    messages,
  };

  try {
    let text = provider === "anthropic" ? await callAnthropic(args) : await callOpenAICompatible(args);
    if (!text) throw new Error("Empty reply");

    const showWhatsApp = text.includes(WHATSAPP_TOKEN);
    text = text.replaceAll(WHATSAPP_TOKEN, "").trim();
    const showQuote = /\bquot(e|ation)\b/i.test(text);

    return res.status(200).json({ reply: text, showWhatsApp, showQuote });
  } catch (err) {
    console.error("[api/chat]", err.message);
    // Signal the client to fall back to the FAQ assistant
    return res.status(200).json({ fallback: true, reason: "provider-error" });
  }
}
