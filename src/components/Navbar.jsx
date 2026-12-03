import { Link, useLocation } from "react-router-dom";
import Logo from "./ui/Logo.jsx";
import { navItems } from "../data/company.js";
import { useScrolled } from "../hooks/useScrolled.js";

/*
  Pale strip with the logo on the left, a floating dark pill of links in the
  middle and the quote button on the right. Same layout on every screen size:
  on phones the pill sits beside the logo and the quote button is hidden
  (it is repeated in the hero, product cards and the chat).
*/
function isActive(to, { pathname, hash }) {
  const [path, anchor] = to.split("#");
  if (anchor) return pathname === path && hash === `#${anchor}`;
  if (path === "/") return pathname === "/" && hash !== "#about";
  return pathname.startsWith(path);
}

export default function Navbar() {
  const location = useLocation();
  const scrolled = useScrolled(8);

  return (
    <header
      className={`sticky top-0 z-50 overflow-hidden bg-[linear-gradient(180deg,#f6f5f1_0%,rgba(246,245,241,0.9)_100%)] px-4 py-2.5 backdrop-blur-md transition-shadow duration-300 sm:px-6 md:py-3.5 ${
        scrolled ? "shadow-[0_10px_30px_-18px_rgba(22,24,27,0.45)]" : ""
      }`}
    >
      {/* Soft colour wash across the top, echoing the logo's gold */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(420px_150px_at_8%_-40%,rgba(231,171,12,0.28),transparent_65%),radial-gradient(380px_140px_at_42%_-46%,rgba(27,85,173,0.14),transparent_66%),radial-gradient(400px_150px_at_78%_-40%,rgba(231,171,12,0.18),transparent_65%)]"
      />
      <nav
        aria-label="Main"
        className="relative mx-auto flex max-w-[1280px] items-center justify-between gap-2.5 sm:gap-4"
      >
        <Link to="/" className="shrink-0" aria-label="PavePro home">
          <Logo className="h-[38px] min-[400px]:h-[42px] min-[461px]:h-11 sm:h-14 lg:h-20" />
        </Link>

        <ul className="no-scrollbar flex min-w-0 items-center gap-px overflow-x-auto rounded-full bg-charcoal-900 p-1 shadow-[0_14px_30px_-16px_rgba(22,24,27,0.6)] sm:gap-1 md:p-1.5">
          {navItems.map((item) => (
              <li key={item.to} className="shrink-0">
                <Link
                  to={item.to}
                  aria-current={isActive(item.to, location) ? "page" : undefined}
                  className={`block whitespace-nowrap rounded-full px-[6px] py-[7px] font-display text-[10px] font-semibold transition-colors duration-200 min-[400px]:px-[9px] min-[400px]:text-[11px] sm:px-3.5 sm:py-2 sm:text-[12.5px] lg:px-[18px] lg:py-2.5 lg:text-[13.5px] ${
                    isActive(item.to, location) ? "bg-white text-charcoal-900" : "text-white/65 hover:text-white"
                  }`}
                >
                  <span className="md:hidden">{item.short}</span>
                  <span className="hidden md:inline">{item.label}</span>
                </Link>
              </li>
          ))}
        </ul>

        <Link
          to="/contact"
          className="hidden shrink-0 rounded-full bg-[linear-gradient(135deg,#f0b823_0%,#e7ab0c_55%,#cf9708_100%)] px-5 py-3 font-display text-[13px] font-bold text-charcoal-900 shadow-[0_10px_24px_-10px_rgba(231,171,12,0.75)] transition-[transform,filter] duration-150 hover:brightness-105 active:scale-95 sm:inline-flex lg:px-6"
        >
          Request a Quote
        </Link>
      </nav>
    </header>
  );
}
