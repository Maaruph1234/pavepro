import { MessageSquareText } from "lucide-react";
import ProductCard from "./ProductCard.jsx";
import Reveal from "./ui/Reveal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";
import Button from "./ui/Button.jsx";
import { products } from "../data/products.js";
import { links } from "../data/company.js";

export default function Products() {
  return (
    <section id="products" aria-labelledby="products-title" className="bg-stone-50 py-24 md:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="02"
            eyebrow="Products & Materials"
            title="Materials for every stage of the build"
            intro="From road surfacing to foundations and block making, we supply the core materials construction projects depend on."
            id="products-title"
          />
          <Reveal delay={0.1} className="shrink-0">
            <Button to="/contact" variant="outlineDark" arrow>
              Request a Quote
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <Reveal key={product.id} delay={(i % 3) * 0.08} className="h-full">
              <ProductCard product={product} index={i} />
            </Reveal>
          ))}

          {/* Sixth tile completes the grid and catches custom requirements */}
          <Reveal delay={0.16} className="h-full">
            <div className="grain flex h-full min-h-[22rem] flex-col justify-between bg-brand-800 p-7 text-white md:p-8">
              <div>
                <MessageSquareText className="h-8 w-8 text-gold-400" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-6 font-condensed text-[2rem] font-bold uppercase leading-none">
                  Not sure what you need?
                </h3>
                <p className="mt-4 text-brand-100/85">
                  Tell us about your project and our team will advise on the right materials and
                  quantities for the job.
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3">
                <Button to="/contact" arrow>
                  Talk to Our Team
                </Button>
                <Button
                  href={links.whatsapp("Hello PavePro, I need advice on materials for my project.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlineLight"
                >
                  Chat on WhatsApp
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
