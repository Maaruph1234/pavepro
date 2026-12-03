import { ArrowUpRight } from "lucide-react";
import Photo from "./ui/Photo.jsx";
import { useRequestQuote } from "../lib/quote.js";

export default function ProductCard({ product, index }) {
  const requestQuote = useRequestQuote();
  return (
    <article
      id={`product-${product.id}`}
      className="group flex h-full scroll-mt-28 flex-col bg-white ring-1 ring-stone-200 transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgba(20,22,26,0.35)]"
    >
      <div className="relative overflow-hidden">
        <Photo
          sources={product.images}
          alt={product.alt}
          label={product.name}
          className="aspect-[4/3]"
          imgClassName="transition-transform duration-700 ease-out-quart group-hover:scale-[1.06]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-transparent to-transparent"
        />
        <span className="absolute left-5 top-5 bg-charcoal-900/80 px-2.5 py-1 font-display text-[11px] font-semibold tabular-nums tracking-[0.14em] text-gold-300 backdrop-blur-sm">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="relative flex flex-1 flex-col p-6 md:p-7">
        <span
          aria-hidden="true"
          className="absolute left-0 top-0 h-[3px] w-12 bg-gold-500 transition-all duration-500 group-hover:w-full"
        />
        <h3 className="font-condensed text-[2rem] font-bold uppercase leading-none text-ink">
          {product.name}
        </h3>
        <p className="mt-3 font-semibold text-charcoal-700">{product.summary}</p>
        <p className="mt-2 text-[15px] text-stone-600">{product.description}</p>
        <div className="mt-auto pt-6">
          <button
            type="button"
            onClick={() => requestQuote(product.name)}
            className="inline-flex items-center gap-2 font-display text-[13px] font-semibold uppercase tracking-[0.12em] text-brand-600 transition-colors hover:text-brand-800"
          >
            Request a Quote
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
            <span className="sr-only">for {product.name}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
