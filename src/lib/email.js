/*
  Contact form delivery via EmailJS (free tier available).
  Set these in Vercel > Project > Settings > Environment Variables
  (and in a local .env file for development):

    VITE_EMAILJS_SERVICE_ID
    VITE_EMAILJS_TEMPLATE_ID
    VITE_EMAILJS_PUBLIC_KEY

  The EmailJS public key is designed to be used in the browser, so it is safe
  to expose. Restrict allowed domains in your EmailJS dashboard.
*/
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export const emailConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

export async function sendEnquiry(values) {
  if (!emailConfigured) {
    const err = new Error("EMAIL_NOT_CONFIGURED");
    err.code = "EMAIL_NOT_CONFIGURED";
    throw err;
  }
  // Loaded only when needed to keep the initial bundle small
  const { default: emailjs } = await import("@emailjs/browser");
  return emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      full_name: values.fullName,
      phone: values.phone,
      email: values.email,
      product: values.product,
      quantity: values.quantity,
      delivery_location: values.location,
      message: values.message || "(none)",
      submitted_at: new Date().toLocaleString("en-NG", { timeZone: "Africa/Lagos" }),
    },
    { publicKey: PUBLIC_KEY }
  );
}

/* Plain-text version of an enquiry, used for WhatsApp and email fallbacks. */
export function enquiryText(v) {
  return [
    "Hello PavePro, I would like a quotation.",
    "",
    `Name: ${v.fullName}`,
    `Phone: ${v.phone}`,
    `Email: ${v.email}`,
    `Product: ${v.product}`,
    `Quantity: ${v.quantity}`,
    `Delivery location: ${v.location}`,
    v.message ? `Message: ${v.message}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}
