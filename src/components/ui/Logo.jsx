import { useState } from "react";
import { company } from "../../data/company.js";

/*
  Shows the official PavePro logo set in src/data/company.js (logo.light / logo.dark).
  Until the files are added, the company name is shown as plain text.
  That text is a stand-in only, not a recreation of the logo.
*/
export default function Logo({ tone = "light", className = "h-10" }) {
  const src = tone === "dark" ? company.logo.dark || company.logo.light : company.logo.light || company.logo.dark;
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return <img src={src} alt="PavePro" className={`w-auto ${className}`} onError={() => setFailed(true)} />;
  }

  return (
    <span
      className={`inline-flex items-center font-condensed text-[1.6rem] font-extrabold uppercase leading-none tracking-wide ${
        tone === "dark" ? "text-white" : "text-ink"
      }`}
    >
      PavePro
    </span>
  );
}
