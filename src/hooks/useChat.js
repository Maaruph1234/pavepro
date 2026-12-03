import { useCallback, useRef, useState } from "react";
import { knowledge } from "../data/chatbotKnowledge.js";
import { answerLocally } from "../lib/faqMatcher.js";

let idCounter = 0;
const makeId = () => `m${Date.now()}-${idCounter++}`;

/*
  Chat state and transport.
  Tries the AI endpoint first. If AI is not configured, the route is missing
  or unreachable, it answers from the local FAQ engine, so the chat always works.
*/
export function useChat() {
  const [messages, setMessages] = useState([
    { id: makeId(), role: "assistant", text: knowledge.welcome },
  ]);
  const [pending, setPending] = useState(false);
  // `vite dev` has no /api routes. Use `vercel dev` and set
  // VITE_CHAT_API_IN_DEV=true to test the AI route locally.
  const aiAvailable = useRef(!import.meta.env.DEV || import.meta.env.VITE_CHAT_API_IN_DEV === "true");

  const send = useCallback(
    async (text) => {
      const content = text.trim().slice(0, 600);
      if (!content || pending) return;

      const userMsg = { id: makeId(), role: "user", text: content };
      const history = [...messages, userMsg];
      setMessages(history);
      setPending(true);

      let reply = null;

      if (aiAvailable.current) {
        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 20000);
          const res = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: controller.signal,
            body: JSON.stringify({
              messages: history
                .slice(-10)
                .map((m) => ({ role: m.role, content: m.text })),
            }),
          });
          clearTimeout(timer);
          const isJson = res.headers.get("content-type")?.includes("application/json");
          if (res.ok && isJson) {
            const data = await res.json();
            if (data?.reply) {
              reply = { text: data.reply, whatsapp: data.showWhatsApp, quote: data.showQuote };
            } else if (data?.fallback && data.reason === "not-configured") {
              aiAvailable.current = false;
            }
          } else if ([404, 405, 501, 503].includes(res.status) || !isJson) {
            aiAvailable.current = false;
          }
        } catch {
          aiAvailable.current = false;
        }
      }

      if (!reply) {
        // Small delay so the fallback feels like a conversation, not a jump
        await new Promise((r) => setTimeout(r, 450));
        reply = answerLocally(content);
      }

      setMessages((m) => [...m, { id: makeId(), role: "assistant", ...reply }]);
      setPending(false);
    },
    [messages, pending]
  );

  return { messages, pending, send };
}
