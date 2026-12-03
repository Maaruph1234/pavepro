import PageHero from "../components/PageHero.jsx";
import Products from "../components/Products.jsx";
import CTASection from "../components/CTASection.jsx";
import { products } from "../data/products.js";
import { usePageMeta } from "../hooks/usePageMeta.js";

export default function ProductsPage() {
  usePageMeta(
    "Products | Asphalt, Gravel, Stone Dust, Sand & Aggregates | PavePro",
    "Asphalt, gravel, stone dust, sand and aggregates for road, building and infrastructure projects. Request a quotation from PavePro."
  );
  return (
    <>
      <PageHero
        eyebrow="Products & Materials"
        title="Asphalt, gravel, stone dust, sand and aggregates"
        intro="The core materials construction and road projects depend on. Choose a product to request a quotation."
        images={products[1].images}
        crumb="Products"
      />
      <Products />
      <CTASection />
    </>
  );
}
