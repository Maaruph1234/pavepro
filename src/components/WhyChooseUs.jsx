import { ShieldCheck, Truck, BadgeDollarSign, Handshake, Layers } from "lucide-react";
import Reveal from "./ui/Reveal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";
import Button from "./ui/Button.jsx";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Quality-focused material supply",
    text: "We pay attention to the materials we supply so they are suitable for the work you are doing.",
  },
  {
    icon: Truck,
    title: "Reliable service",
    text: "Clear communication and dependable follow-through on the supply arrangements we agree with you.",
  },
  {
    icon: BadgeDollarSign,
    title: "Competitive pricing",
    text: "Fair, transparent quotations based on your material, quantity and delivery location.",
  },
  {
    icon: Handshake,
    title: "Customer-focused operations",
    text: "We listen to what your project needs and keep you informed from enquiry to supply.",
  },
  {
    icon: Layers,
    title: "Solutions for different requirements",
    text: "From small building jobs to larger civil works, we help you source the right mix of materials.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="grain relative overflow-hidden bg-charcoal-900 py-24 text-white md:py-32"
    >
      <div className="container-page grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              index="03"
              eyebrow="Why Choose PavePro"
              title="A supply partner you can build on"
              intro="Construction schedules depend on materials arriving as agreed. That is the standard we hold ourselves to."
              tone="dark"
              id="why-title"
            />
            <Reveal delay={0.15} className="mt-10">
              <Button to="/contact" arrow>
                Request a Quote
              </Button>
            </Reveal>
          </div>
        </div>

        <ul className="lg:col-span-7">
          {reasons.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 0.06}>
              <div className="group grid grid-cols-[auto_1fr] gap-x-6 border-t border-white/12 py-8 last:border-b md:gap-x-8">
                <span className="flex h-12 w-12 items-center justify-center border border-white/15 text-gold-400 transition-colors duration-300 group-hover:border-gold-500 group-hover:bg-gold-500 group-hover:text-ink">
                  <r.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-condensed text-2xl font-bold uppercase leading-tight md:text-[1.75rem]">
                    {r.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-stone-200/70">{r.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
