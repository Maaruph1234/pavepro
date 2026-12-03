import Hero from "../components/Hero.jsx";
import About from "../components/About.jsx";
import Products from "../components/Products.jsx";
import WhyChooseUs from "../components/WhyChooseUs.jsx";
import SocialUpdates from "../components/SocialUpdates.jsx";
import CTASection from "../components/CTASection.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";

export default function Home() {
  usePageMeta(
    "PavePro | Construction & Quarry Materials Supplier in Nigeria",
    "PavePro supplies asphalt, gravel, stone dust, sand and aggregates for building, road and infrastructure projects in Nigeria. Request a quotation today."
  );
  return (
    <>
      <Hero />
      <About />
      <Products />
      <WhyChooseUs />
      <SocialUpdates />
      <CTASection />
    </>
  );
}
