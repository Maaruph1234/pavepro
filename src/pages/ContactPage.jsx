import PageHero from "../components/PageHero.jsx";
import Contact from "../components/Contact.jsx";
import { ctaImages } from "../data/products.js";
import { usePageMeta } from "../hooks/usePageMeta.js";

export default function ContactPage() {
  usePageMeta(
    "Contact & Request a Quote | PavePro",
    "Request a quotation for asphalt, gravel, stone dust, sand or aggregates. Call or WhatsApp +234 811 426 7914 or email info@pavepro.com.ng."
  );
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's supply what you need"
        intro="Tell us the material, quantity and delivery location and our team will respond with a quotation."
        images={ctaImages}
        crumb="Contact"
      />
      <Contact />
    </>
  );
}
