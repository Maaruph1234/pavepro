import Photo from "./ui/Photo.jsx";
import Reveal from "./ui/Reveal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";
import { company } from "../data/company.js";
import { aboutImages } from "../data/products.js";
import Button from "./ui/Button.jsx";

export default function About({ showMore = false }) {
  const { about } = company;
  return (
    <section id="about" aria-labelledby="about-title" className="bg-white py-24 md:py-32">
      <div className="container-page grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading index="01" eyebrow="About PavePro" title={about.heading} id="about-title" />
          <Reveal delay={0.1} className="mt-8 space-y-5 text-lg text-stone-600">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          {showMore && (
            <Reveal delay={0.15} className="mt-8">
              <Button to="/about" variant="outlineDark" arrow>
                More About PavePro
              </Button>
            </Reveal>
          )}

          {/* Editable company facts. Replace placeholders in src/data/company.js */}
          <Reveal delay={0.2}>
            <dl className="mt-10 grid grid-cols-1 border-t border-stone-200 sm:grid-cols-2">
              {about.placeholders.map((item) => (
                <div
                  key={item.label}
                  className="border-b border-stone-200 py-5 sm:border-b-0 sm:pr-4 sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:pl-5"
                >
                  <dt className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-500">
                    {item.label}
                  </dt>
                  <dd
                    className={`mt-2 font-display text-[15px] font-semibold ${
                      item.value.startsWith("[") ? "text-stone-400 italic" : "text-ink"
                    }`}
                  >
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative lg:col-span-6">
          <div className="relative">
            <Photo
              sources={aboutImages}
              alt="Aerial view of a quarry site"
              className="aspect-[4/5] w-full sm:aspect-[5/4] lg:aspect-[4/5]"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -left-5 -z-0 hidden h-1/2 w-1/2 border-b-[3px] border-l-[3px] border-gold-500 md:block"
            />
          </div>
          <div className="absolute -bottom-6 right-4 max-w-[17rem] bg-brand-700 p-6 text-white shadow-xl md:right-8">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-300">
              Our commitment
            </p>
            <p className="mt-2 font-condensed text-2xl font-bold uppercase leading-tight">
              The right materials, supplied the right way.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
