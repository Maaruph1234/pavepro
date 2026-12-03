import PageHero from "../components/PageHero.jsx";
import SocialUpdates from "../components/SocialUpdates.jsx";
import CTASection from "../components/CTASection.jsx";
import { heroImages } from "../data/products.js";
import { usePageMeta } from "../hooks/usePageMeta.js";

export default function UpdatesPage() {
  usePageMeta("Our Updates | PavePro", "Recent videos and updates from the PavePro team.");
  return (
    <>
      <PageHero
        eyebrow="Our Updates"
        title="News from the yard and the road"
        intro="Videos from the PavePro team. Follow @pavepromaterials on TikTok for more."
        images={heroImages}
        crumb="Our Updates"
      />
      <SocialUpdates />
      <CTASection />
    </>
  );
}
