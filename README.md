# PavePro Corporate Website

Multi-page corporate website for PavePro, a construction and quarry materials supplier.

**Stack:** React 19 + Vite, React Router (pages: Home, About, Products, Updates, Contact), Tailwind CSS v4, Framer Motion, Lucide icons, EmailJS (contact form), a Vercel serverless function (AI chatbot), self-hosted fonts (Mango Grotesque for headings, Archivo, Source Sans 3), and the dotLottie player for the crane animation. Everything is free and open source.

---

## 1. Quick start

```bash
npm install
cp .env.example .env     # fill in later, the site works without it
npm run dev              # http://localhost:5173
npm run build            # production build in /dist
npm run preview          # serve the production build locally
```

Requires Node 20 or newer.

---

## 2. Project structure

```
api/
  chat.js                 Serverless AI endpoint (keys stay on the server)
public/
  logo/                   Put the official logo files here
  images/products/        Put PavePro's own product photos here
  social/                 Images for the two social posts
  favicon.svg             Interim favicon (replace with logo mark)
src/
  data/                   ALL editable content lives here
    company.js            Name, contact details, logo paths, about text, social links
    products.js           The five products and all photos
    socialPosts.js        The two "From Our Updates" posts
    chatbotKnowledge.js   Everything the chatbot knows
  components/             Sections (Navbar, Hero, About, Products, ...)
    ui/                   Reusable Button, Photo, Logo, SectionHeading, Reveal
    Chatbot/ChatWidget.jsx
  hooks/                  useChat, useScrolled, useActiveSection
  lib/                    email.js (EmailJS), faqMatcher.js (offline bot), quote.js
  styles/index.css        Design tokens: brand colours and fonts
```

You should rarely need to edit components. Content changes go in `src/data/`.

---

## 3. Before launch: content still needed

Placeholders are clearly marked with `[square brackets]` or `placeholder: true`. Nothing has been invented.

| Item | Where to update |
|---|---|
| Mango Grotesque font | Download (free / pay what you want) from rajputrajesh-448.gumroad.com/l/MangoGrotesque and save the variable file as `public/fonts/MangoGrotesque-VF.woff2` (or `.ttf`) |
| Update videos | Save MP4s as `public/videos/update-1.mp4`, `update-2.mp4` (add more in `src/data/socialPosts.js`) |
| Other social media links (TikTok is set) | `company.social` in `src/data/company.js` |
| Founded year, location, coverage | `company.about.placeholders` |
| Delivery locations and arrangements | `src/data/chatbotKnowledge.js` |
| Pricing (only if PavePro wants it public) | `pricing` in `src/data/chatbotKnowledge.js` |
| Share image (1200x630) | `public/og-image.jpg` |
| Domain | Replace `https://pavepro.com.ng/` in `index.html`, `public/robots.txt`, `public/sitemap.xml` if different |

### Photos

The site currently uses interim photos from Unsplash (free for commercial use under the Unsplash Licence). For a real business, PavePro's own site and stockpile photos will build more trust. To swap a photo:

1. Save it to `public/images/products/sand.jpg` (or similar). Aim for 1600px wide, under 300 KB (compress with squoosh.app).
2. In `src/data/products.js`, change the entry to `images: ["/images/products/sand.jpg"]`.

If a photo fails to load, a neutral textured panel is shown so the layout never breaks.

Interim photo credits (Unsplash): Gerold Hinzen (hero), Team Kiesel (about), Lachlan Cormie (CTA), Lili Kovac (asphalt), Dylan Hunter (gravel), Gabrielle Henderson (stone dust), Unsplash photo IKCjF9gBU00 (sand), Vivian Arcidiacono (aggregates).

---

## 4. Contact form (EmailJS)

The form validates every field. It never shows a fake success message.

- **Configured:** enquiries are emailed to PavePro and the visitor sees a real confirmation.
- **Not configured, or sending fails:** the visitor keeps their details and gets one-tap buttons to send the same enquiry by WhatsApp or email.

Setup (free tier is enough to start):

1. Create an account at emailjs.com.
2. **Email Services:** connect the inbox that should receive enquiries (info@pavepro.com.ng). Note the **Service ID**.
3. **Email Templates:** create a template. Set "To" to `info@pavepro.com.ng` and "Reply To" to `{{email}}`. Use these variables in the body:
   ```
   New quotation request

   Name: {{full_name}}
   Phone: {{phone}}
   Email: {{email}}
   Product: {{product}}
   Quantity: {{quantity}}
   Delivery location: {{delivery_location}}
   Message: {{message}}
   Submitted: {{submitted_at}}
   ```
   Note the **Template ID**.
4. **Account > General:** copy the **Public Key**. Under **Security**, restrict allowed origins to your domain.
5. Set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` in `.env` and in Vercel, then redeploy.

The EmailJS public key is meant for browsers, so it is safe in frontend code.

---

## 5. PavePro Assistant (chatbot)

Two modes, switched automatically:

1. **FAQ mode (default, no setup).** Answers from `src/data/chatbotKnowledge.js` using keyword matching. Unknown questions get a WhatsApp button.
2. **AI mode.** When AI keys are set in Vercel, `/api/chat` sends the conversation plus the knowledge base to your chosen model. If the provider fails, the bot falls back to FAQ mode.

In both modes the bot is instructed never to invent prices, stock, delivery times, specs or company facts. Edit the knowledge file to change what it knows; no UI changes needed.

### Environment variables (server only, never prefix with `VITE_`)

| Variable | Example |
|---|---|
| `AI_PROVIDER` | `openai` (any OpenAI-compatible API) or `anthropic` |
| `AI_API_KEY` | your secret key |
| `AI_MODEL` | `gpt-4o-mini`, `llama-3.1-8b-instant`, `claude-haiku-4-5`, ... |
| `AI_BASE_URL` | optional, e.g. `https://api.groq.com/openai/v1` or `https://openrouter.ai/api/v1` |
| `ALLOWED_ORIGINS` | optional, e.g. `https://pavepro.com.ng,https://www.pavepro.com.ng` |

Groq and OpenRouter both offer free tiers with OpenAI-compatible APIs.

Local testing of the AI route: install the Vercel CLI, run `vercel dev`, and set `VITE_CHAT_API_IN_DEV=true` in `.env`. With plain `npm run dev`, the bot uses FAQ mode.

---

## 6. Deploying to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New > Project**, import the repo. The Vite preset is detected (settings are also in `vercel.json`).
3. Add the environment variables from sections 4 and 5 (Production and Preview).
4. Deploy. `/api/chat` is deployed automatically as a serverless function.
5. **Settings > Domains:** add `pavepro.com.ng` and follow the DNS instructions from your domain registrar.

After deploying, check: navigation links, "Request a Quote" buttons pre-select products in the form, WhatsApp opens to +234 811 426 7914, a test form submission arrives in the inbox, and the chatbot answers.

---

## 7. Pages and routing

Pages live in `src/pages/`. Vercel serves `index.html` for every non-API path (see `rewrites` in `vercel.json`), so links like `/products` work on refresh.

"Request a Quote" buttons open `/contact?product=Gravel`, which pre-selects the product in the form.

## 8. Notes

- Mobile-first, accessible (skip link, labelled form fields, keyboard and Escape support, reduced-motion support).
- Images below the hero are lazy-loaded; fonts are self-hosted (no Google Fonts requests).
- SEO: title, description, Open Graph, Twitter card, JSON-LD organisation data, robots.txt and sitemap.xml are in place.
