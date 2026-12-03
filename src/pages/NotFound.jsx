import Button from "../components/ui/Button.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";

export default function NotFound() {
  usePageMeta("Page not found | PavePro");
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">404</p>
      <h1 className="mt-3 font-condensed text-5xl font-extrabold uppercase text-ink md:text-7xl">Page not found</h1>
      <p className="mt-4 max-w-md text-stone-600">The page you're looking for doesn't exist or has moved.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button to="/" arrow>Back to Home</Button>
        <Button to="/products" variant="outlineDark">View Products</Button>
      </div>
    </section>
  );
}
