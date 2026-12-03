import { useEffect, useRef, useState } from "react";
import { Mail, Phone, MapPin, Clock, ArrowUpRight, CheckCircle2, AlertTriangle, Loader2, Send } from "lucide-react";
import Reveal from "./ui/Reveal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";
import Button from "./ui/Button.jsx";
import { WhatsAppIcon } from "./ui/WhatsAppIcon.jsx";
import { company, links } from "../data/company.js";
import { products } from "../data/products.js";
import { useSearchParams } from "react-router-dom";
import { emailConfigured, enquiryText, sendEnquiry } from "../lib/email.js";

const empty = {
  fullName: "",
  phone: "",
  email: "",
  product: "",
  quantity: "",
  location: "",
  message: "",
  company_website: "", // honeypot, must stay empty
};

const productOptions = [...products.map((p) => p.name), "Multiple products / Not sure"];

function validate(v) {
  const e = {};
  if (v.fullName.trim().length < 2) e.fullName = "Please enter your full name.";
  const digits = v.phone.replace(/[^\d]/g, "");
  if (digits.length < 10 || digits.length > 15) e.phone = "Please enter a valid phone number, e.g. 0801 234 5678.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (!v.product) e.product = "Please choose a product.";
  if (!v.quantity.trim()) e.quantity = "Please tell us the quantity you need.";
  if (v.location.trim().length < 2) e.location = "Please enter the delivery location.";
  if (v.message.length > 2000) e.message = "Please keep your message under 2,000 characters.";
  return e;
}

function Field({ id, label, error, required, children, hint }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-charcoal-700">
        {label}
        {required && <span className="text-gold-600"> *</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-stone-500">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass = (hasError) =>
  `block w-full border bg-white px-4 py-3.5 text-[16px] text-ink placeholder:text-stone-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/30 ${
    hasError ? "border-red-600 focus:border-red-600" : "border-stone-200 focus:border-brand-500"
  }`;

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error | not-configured
  const formRef = useRef(null);
  const statusRef = useRef(null);

  // Pre-select a product from links like /contact?product=Gravel
  const [searchParams] = useSearchParams();
  const productParam = searchParams.get("product");
  useEffect(() => {
    if (productParam && productOptions.includes(productParam)) {
      setValues((v) => ({ ...v, product: productParam }));
      setErrors((er) => ({ ...er, product: undefined }));
      setStatus((s) => (s === "success" ? "idle" : s));
    }
  }, [productParam]);

  useEffect(() => {
    if (["success", "error", "not-configured"].includes(status)) statusRef.current?.focus();
  }, [status]);

  const update = (key) => (e) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (values.company_website) return; // bot
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      formRef.current?.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      await sendEnquiry(values);
      setStatus("success");
      setValues(empty);
    } catch (err) {
      setStatus(err?.code === "EMAIL_NOT_CONFIGURED" ? "not-configured" : "error");
    }
  };

  const fallbackMessage = enquiryText(values);
  const mailtoHref = `${links.email}?subject=${encodeURIComponent("Quotation request")}&body=${encodeURIComponent(fallbackMessage)}`;

  const err = (k) => errors[k];
  const aria = (k) => ({
    "aria-invalid": err(k) ? "true" : undefined,
    "aria-describedby": err(k) ? `${k}-error` : undefined,
  });

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-white py-24 md:py-32">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            index="05"
            eyebrow="Contact Us"
            title="Request a quotation"
            intro="Send us your requirements and our team will get back to you. For a faster response, reach us directly on WhatsApp."
            id="contact-title"
          />

          <Reveal delay={0.1}>
            <ul className="mt-10 divide-y divide-stone-200 border-y border-stone-200">
              <li>
                <a href={links.email} className="group flex items-center gap-5 py-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-500">Email</span>
                    <span className="font-semibold text-ink group-hover:text-brand-600">{company.contact.email}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={links.phone} className="group flex items-center gap-5 py-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-500">Phone</span>
                    <span className="font-semibold text-ink group-hover:text-brand-600">{company.contact.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={links.whatsapp()} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 py-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#e8f6ee] text-[#1f9d55] transition-colors group-hover:bg-[#1f9d55] group-hover:text-white">
                    <WhatsAppIcon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-500">WhatsApp</span>
                    <span className="font-semibold text-ink group-hover:text-[#1f9d55]">{company.contact.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-5 py-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-brand-50 text-brand-600">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-500">Office</span>
                  <span className="font-semibold text-ink">{company.contact.address}</span>
                </span>
              </li>
              <li className="flex items-center gap-5 py-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-brand-50 text-brand-600">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-500">Hours</span>
                  <span className="font-semibold text-ink">{company.contact.hours}</span>
                </span>
              </li>
            </ul>
          </Reveal>

          {/* Map preview (Google Maps embed, no API key needed) */}
          <Reveal delay={0.15} className="mt-8">
            <figure className="overflow-hidden ring-1 ring-stone-200">
              <iframe
                title="Map showing PavePro's office in Kubwa, Abuja"
                src={links.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[280px] w-full border-0 grayscale-[35%] md:h-[320px]"
              />
              <figcaption className="flex items-center justify-between gap-4 bg-stone-50 px-5 py-4">
                <span className="text-sm text-stone-600">Kubwa, Abuja, FCT</span>
                <a
                  href={links.map}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-display text-[12px] font-semibold uppercase tracking-[0.12em] text-brand-600 hover:text-brand-800"
                >
                  Get directions <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="scroll-mt-28 lg:col-span-7">
          <div id="enquiry" className="scroll-mt-28" />
          <div className="relative bg-stone-50 p-6 ring-1 ring-stone-200 sm:p-8 md:p-10">
            <span aria-hidden="true" className="absolute left-0 top-0 h-[3px] w-24 bg-gold-500" />
            <h3 className="font-condensed text-3xl font-bold uppercase text-ink">Enquiry form</h3>
            <p className="mt-2 text-stone-600">Fields marked * are required.</p>

            {status === "success" ? (
              <div ref={statusRef} tabIndex={-1} role="status" className="mt-8 border-l-4 border-green-700 bg-green-50 p-6 focus:outline-none">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-green-700" aria-hidden="true" />
                  <div>
                    <p className="font-display text-lg font-semibold text-ink">Thank you. Your enquiry has been sent.</p>
                    <p className="mt-1 text-stone-600">
                      Our team will get back to you. If your request is urgent, message us on WhatsApp.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <Button as="button" type="button" size="sm" variant="outlineDark" onClick={() => setStatus("idle")}>
                        Send another enquiry
                      </Button>
                      <Button href={links.whatsapp()} target="_blank" rel="noopener noreferrer" size="sm" variant="whatsapp" icon={WhatsAppIcon}>
                        WhatsApp
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field id="fullName" label="Full name" required error={err("fullName")}>
                    <input id="fullName" name="fullName" type="text" autoComplete="name" value={values.fullName} onChange={update("fullName")} className={inputClass(err("fullName"))} {...aria("fullName")} />
                  </Field>
                </div>
                <Field id="phone" label="Phone number" required error={err("phone")}>
                  <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="0801 234 5678" value={values.phone} onChange={update("phone")} className={inputClass(err("phone"))} {...aria("phone")} />
                </Field>
                <Field id="email" label="Email address" required error={err("email")}>
                  <input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" value={values.email} onChange={update("email")} className={inputClass(err("email"))} {...aria("email")} />
                </Field>
                <Field id="product" label="Product required" required error={err("product")}>
                  <select id="product" name="product" value={values.product} onChange={update("product")} className={`${inputClass(err("product"))} appearance-none bg-[url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%237b7a73' stroke-width='1.8'><path d='M1 1.5l5 5 5-5'/></svg>")] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10`} {...aria("product")}>
                    <option value="">Select a product</option>
                    {productOptions.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </Field>
                <Field id="quantity" label="Quantity required" required error={err("quantity")} hint="e.g. 3 trips, 60 tonnes">
                  <input id="quantity" name="quantity" type="text" value={values.quantity} onChange={update("quantity")} className={inputClass(err("quantity"))} {...aria("quantity")} />
                </Field>
                <div className="sm:col-span-2">
                  <Field id="location" label="Delivery location" required error={err("location")}>
                    <input id="location" name="location" type="text" autoComplete="address-level2" placeholder="Site address, area and state" value={values.location} onChange={update("location")} className={inputClass(err("location"))} {...aria("location")} />
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field id="message" label="Additional message" error={err("message")}>
                    <textarea id="message" name="message" rows={4} value={values.message} onChange={update("message")} placeholder="Anything else we should know about your project or timeline?" className={`${inputClass(err("message"))} resize-y`} {...aria("message")} />
                  </Field>
                </div>

                {/* Honeypot field: hidden from people, catches basic spam bots */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="company_website">Leave this empty</label>
                  <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" value={values.company_website} onChange={update("company_website")} />
                </div>

                {(status === "error" || status === "not-configured") && (
                  <div ref={statusRef} tabIndex={-1} role="alert" className="border-l-4 border-gold-500 bg-gold-100/60 p-5 focus:outline-none sm:col-span-2">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-ink">
                          {status === "not-configured"
                            ? "Online sending is not available yet."
                            : "We couldn't send your enquiry just now."}
                        </p>
                        <p className="mt-1 text-[15px] text-charcoal-700">
                          Your details are still here. Send them to us on WhatsApp or by email in one tap.
                        </p>
                        <div className="mt-4 flex flex-wrap gap-3">
                          <Button href={links.whatsapp(fallbackMessage)} target="_blank" rel="noopener noreferrer" size="sm" variant="whatsapp" icon={WhatsAppIcon}>
                            Send on WhatsApp
                          </Button>
                          <Button href={mailtoHref} size="sm" variant="outlineDark" icon={Mail}>
                            Send by email
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-col-reverse items-start gap-4 pt-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-stone-500">
                    We only use your details to respond to this enquiry.
                  </p>
                  <Button as="button" type="submit" size="lg" icon={status === "sending" ? undefined : Send} disabled={status === "sending"} className="w-full sm:w-auto">
                    {status === "sending" ? (
                      <span className="inline-flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
                      </span>
                    ) : (
                      "Send Enquiry"
                    )}
                  </Button>
                </div>
                {!emailConfigured && import.meta.env.DEV && (
                  <p className="text-xs text-stone-500 sm:col-span-2">
                    Dev note: EmailJS keys are not set, so submitting shows the WhatsApp/email fallback. See README.
                  </p>
                )}
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
