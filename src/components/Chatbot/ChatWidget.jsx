import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, Send, FileText, HardHat } from "lucide-react";
import { useChat } from "../../hooks/useChat.js";
import { knowledge } from "../../data/chatbotKnowledge.js";
import { links } from "../../data/company.js";
import { useRequestQuote } from "../../lib/quote.js";
import { WhatsAppIcon } from "../ui/WhatsAppIcon.jsx";

const suggestions = [
  "What products do you supply?",
  "How do I get a quote?",
  "Do you deliver?",
  "How much is gravel?",
];

function Message({ msg, onQuote }) {
  const mine = msg.role === "user";
  return (
    <div className={`flex ${mine ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[85%] ${mine ? "items-end" : "items-start"} flex flex-col gap-2`}>
        <div
          className={`px-4 py-3 text-[15px] leading-relaxed ${
            mine
              ? "bg-brand-600 text-white"
              : "border border-stone-200 bg-white text-charcoal-800"
          }`}
        >
          {msg.text}
        </div>
        {!mine && (msg.quote || msg.whatsapp) && (
          <div className="flex flex-wrap gap-2">
            {msg.quote && (
              <button
                type="button"
                onClick={() => onQuote(typeof msg.quote === "string" ? msg.quote : undefined)}
                className="inline-flex items-center gap-1.5 bg-gold-500 px-3 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-ink hover:bg-gold-400"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" /> Request a Quote
              </button>
            )}
            {msg.whatsapp && (
              <a
                href={links.whatsapp("Hello PavePro, I have a question from your website.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#1f9d55] px-3 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-white hover:bg-[#178a49]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" /> Chat on WhatsApp
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const { messages, pending, send } = useChat();
  const requestQuote = useRequestQuote();
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, pending, open]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 150);
    const onKey = (e) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const submit = (e) => {
    e.preventDefault();
    send(input);
    setInput("");
  };

  const onQuote = (product) => {
    setOpen(false);
    requestQuote(product);
  };

  const userHasSpoken = messages.some((m) => m.role === "user");

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="false"
            aria-label={knowledge.assistantName}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.25, 1, 0.5, 1] }}
            className="fixed inset-x-0 bottom-0 z-[60] flex h-[100svh] flex-col bg-stone-50 shadow-[0_30px_80px_-20px_rgba(20,22,26,0.45)] sm:inset-x-auto sm:bottom-24 sm:right-6 sm:h-[600px] sm:max-h-[calc(100svh-8rem)] sm:w-[390px] sm:ring-1 sm:ring-stone-200"
          >
            <header className="grain flex items-center justify-between bg-charcoal-900 px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <span className="relative flex h-10 w-10 items-center justify-center bg-brand-600 text-gold-400">
                  <HardHat className="h-5 w-5" aria-hidden="true" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 border-2 border-charcoal-900 bg-green-500" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-[15px] font-semibold">{knowledge.assistantName}</p>
                  <p className="text-xs text-stone-200/70">Product and quotation help</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  launcherRef.current?.focus();
                }}
                aria-label="Close chat"
                className="flex h-10 w-10 items-center justify-center text-white/80 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-5" aria-live="polite" aria-relevant="additions">
              {messages.map((m) => (
                <Message key={m.id} msg={m} onQuote={onQuote} />
              ))}
              {pending && (
                <div className="flex justify-start" aria-label="Assistant is typing">
                  <div className="flex gap-1 border border-stone-200 bg-white px-4 py-4">
                    {[0, 1, 2].map((i) => (
                      <span key={i} className="h-1.5 w-1.5 animate-bounce bg-stone-400" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              )}
              {!userHasSpoken && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="border border-brand-200 bg-white px-3 py-2 text-left text-[13px] text-brand-700 transition-colors hover:border-brand-500 hover:bg-brand-50"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-stone-200 bg-white">
              <form onSubmit={submit} className="flex items-center gap-2 p-3">
                <label htmlFor="chat-input" className="sr-only">Type your message</label>
                <input
                  id="chat-input"
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={600}
                  autoComplete="off"
                  placeholder="Ask about products or quotes…"
                  className="h-12 flex-1 border border-stone-200 bg-stone-50 px-4 text-[16px] placeholder:text-stone-400 focus:border-brand-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || pending}
                  aria-label="Send message"
                  className="flex h-12 w-12 items-center justify-center bg-brand-600 text-white transition-colors hover:bg-brand-500 disabled:bg-stone-200 disabled:text-stone-400"
                >
                  <Send className="h-5 w-5" />
                </button>
              </form>
              <a
                href={links.whatsapp("Hello PavePro, I have a question from your website.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border-t border-stone-100 py-2.5 text-xs text-stone-500 hover:text-[#1f9d55]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" /> Prefer a person? Chat with our team on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close PavePro Assistant" : "Open PavePro Assistant"}
        className={`fixed bottom-5 right-5 z-[61] h-14 items-center gap-3 bg-brand-600 pl-4 pr-5 text-white shadow-[0_14px_30px_-10px_rgba(11,54,122,0.7)] transition-colors hover:bg-brand-500 sm:bottom-6 sm:right-6 ${
          open ? "hidden sm:flex" : "flex"
        }`}
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        <span className="hidden font-display text-[13px] font-semibold uppercase tracking-[0.1em] sm:inline">
          {open ? "Close" : "Ask PavePro"}
        </span>
        {!open && <span className="absolute -right-1 -top-1 h-3 w-3 bg-gold-500" aria-hidden="true" />}
      </button>
    </>
  );
}
