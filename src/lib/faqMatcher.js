/*
  Offline answer engine used when no AI provider is configured or the API
  is unreachable. It only ever answers from chatbotKnowledge.js.
*/
import { knowledge } from "../data/chatbotKnowledge.js";

const norm = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();

const GREETING = /^(hi|hello|hey|good (morning|afternoon|evening)|howdy|salam|salaam|bawo|kedu|sannu)\b/;
const THANKS = /\b(thanks|thank you|thank u|appreciate)\b/;
const HUMAN = /\b(human|agent|person|someone|staff|representative|speak|call me|talk to)\b/;

export function answerLocally(input) {
  const q = norm(input);

  if (!q) return { text: "Could you type your question again?" };

  if (HUMAN.test(q)) {
    return {
      text: "Of course. Our team is available on WhatsApp and will be happy to help you directly.",
      whatsapp: true,
    };
  }

  if (GREETING.test(q) && q.split(" ").length <= 4) {
    return {
      text: "Hello! I can tell you about our asphalt, gravel, stone dust, sand and aggregates, or help you request a quotation. What would you like to know?",
    };
  }

  if (THANKS.test(q) && q.split(" ").length <= 6) {
    return { text: "You're welcome. If you need anything else, just ask." };
  }

  // A specific product mentioned?
  const product = knowledge.products.find((p) => {
    const name = norm(p.name);
    const singular = name.replace(/s$/, "");
    return q.includes(name) || q.includes(singular);
  });

  // Score FAQs by keyword hits
  let best = null;
  let bestScore = 0;
  for (const faq of knowledge.faqs) {
    let score = 0;
    for (const kw of faq.keywords) if (q.includes(norm(kw))) score += kw.includes(" ") ? 2 : 1;
    if (score > bestScore) {
      best = faq;
      bestScore = score;
    }
  }

  // Price questions always get the pricing answer, even with a product named
  const priceFaq = knowledge.faqs.find((f) => f.question.toLowerCase().includes("cost"));
  if (best === priceFaq && bestScore > 0) {
    return {
      text: product
        ? `We don't publish prices for ${product.name.toLowerCase()} because they depend on quantity and delivery location. ${best.answer.split(". ").slice(1).join(". ")}`
        : best.answer,
      quote: true,
      whatsapp: true,
    };
  }

  if (product) {
    return {
      text: `${product.name}: ${product.description} For a quotation, tell us the quantity and delivery location.`,
      quote: product.name,
    };
  }

  if (best && bestScore > 0) {
    const quoteRelated = /quote|price|deliver|order|buy/.test(best.keywords.join(" "));
    return { text: best.answer, quote: quoteRelated || undefined };
  }

  return {
    text: "I don't have that detail yet. Our team can answer you directly on WhatsApp.",
    whatsapp: true,
  };
}
