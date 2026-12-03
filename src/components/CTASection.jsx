import Photo from "./ui/Photo.jsx";
import Reveal from "./ui/Reveal.jsx";
import Button from "./ui/Button.jsx";
import { WhatsAppIcon } from "./ui/WhatsAppIcon.jsx";
import { ctaImages } from "../data/products.js";
import { links } from "../data/company.js";

export default function CTASection() {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-brand-900 text-white">
      <Photo
        sources={ctaImages}
        alt=""
        quiet
        className="absolute inset-0 -z-10 h-full w-full"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-brand-900/85" />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 -z-10 w-2 bg-gold-500"
      />
      <div className="container-page py-24 md:py-28">
        <Reveal className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="mb-5 font-display text-[12px] font-semibold uppercase tracking-[0.24em] text-gold-300">
              Material enquiries &amp; quotations
            </p>
            <h2
              id="cta-title"
              className="font-condensed text-[2.8rem] font-extrabold uppercase leading-[0.92] sm:text-6xl lg:text-7xl"
            >
              Have a Project?
              <span className="block text-gold-400">Let&rsquo;s Supply What You Need.</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg text-brand-100/85">
              Tell us the material, quantity and delivery location. Our team will respond with a
              quotation.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
            <Button to="/contact" size="lg" arrow>
              Request a Quote
            </Button>
            <Button
              href={links.whatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              variant="whatsapp"
              icon={WhatsAppIcon}
            >
              Chat on WhatsApp
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
