import Reveal from "./Reveal.jsx";

/*
  Section label pattern: gold eyebrow label, then title.
  `tone` switches colours for dark sections.
*/
export default function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  tone = "light",
  align = "left",
  id,
  className = "",
}) {
  const dark = tone === "dark";
  return (
    <Reveal className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <div
        className={`mb-5 flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}
      >
        <span
          className={`font-display text-[12px] font-semibold uppercase tracking-[0.22em] ${
            dark ? "text-gold-400" : "text-gold-600"
          }`}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        id={id}
        className={`font-condensed text-[2.5rem] font-bold uppercase leading-[0.95] sm:text-5xl lg:text-[3.6rem] ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 text-lg ${dark ? "text-stone-200/80" : "text-stone-600"}`}>{intro}</p>
      )}
    </Reveal>
  );
}
