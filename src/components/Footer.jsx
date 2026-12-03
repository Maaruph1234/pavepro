import { Mail, Phone, ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "./ui/Logo.jsx";
import SocialIcon from "./ui/SocialIcon.jsx";
import { WhatsAppIcon } from "./ui/WhatsAppIcon.jsx";
import { company, links, navItems } from "../data/company.js";
import { products } from "../data/products.js";

const headingClass = "font-display text-[12px] font-semibold uppercase tracking-[0.22em] text-gold-400";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="grain bg-charcoal-900 text-stone-200/80">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <span className="inline-block rounded-2xl bg-[#f6f5f1] px-4 py-3">
            <Logo className="h-20" />
          </span>
          <p className="mt-6 max-w-sm">{company.shortDescription}</p>
          <ul className="mt-8 flex gap-2" aria-label="Social media">
            {company.social.map((s) => (
              <li key={s.name}>
                {s.url ? (
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`PavePro on ${s.name}`}
                    className="flex h-10 w-10 items-center justify-center border border-white/15 text-white transition-colors hover:border-gold-500 hover:bg-gold-500 hover:text-ink"
                  >
                    <SocialIcon name={s.name} className="h-[18px] w-[18px]" />
                  </a>
                ) : (
                  <span
                    title={`${s.name}: coming soon`}
                    className="flex h-10 w-10 cursor-default items-center justify-center border border-white/10 text-white/35"
                  >
                    <SocialIcon name={s.name} className="h-[18px] w-[18px]" />
                    <span className="sr-only">{s.name} (coming soon)</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className={headingClass}>Company</h2>
          <ul className="mt-5 space-y-3">
            {navItems.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="transition-colors hover:text-white">{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <h2 className={headingClass}>Products</h2>
          <ul className="mt-5 space-y-3">
            {products.map((p) => (
              <li key={p.id}>
                <Link to={`/products#product-${p.id}`} className="transition-colors hover:text-white">{p.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h2 className={headingClass}>Contact</h2>
          <ul className="mt-5 space-y-4">
            <li>
              <a href={links.email} className="flex items-center gap-3 transition-colors hover:text-white">
                <Mail className="h-4 w-4 text-gold-400" aria-hidden="true" /> {company.contact.email}
              </a>
            </li>
            <li>
              <a href={links.phone} className="flex items-center gap-3 transition-colors hover:text-white">
                <Phone className="h-4 w-4 text-gold-400" aria-hidden="true" /> {company.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={links.whatsapp()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition-colors hover:text-white">
                <WhatsAppIcon className="h-4 w-4 text-gold-400" /> WhatsApp us
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-start justify-between gap-4 py-6 text-sm sm:flex-row sm:items-center">
          <p>&copy; {year} PavePro. All rights reserved.</p>
          <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="inline-flex items-center gap-2 font-display text-[12px] font-semibold uppercase tracking-[0.18em] transition-colors hover:text-white">
            Back to top <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
