import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Photo from "./ui/Photo.jsx";

/* Banner at the top of inner pages: title, intro and breadcrumb over a photo. */
export default function PageHero({ eyebrow, title, intro, images = [], crumb }) {
  const reduce = useReducedMotion();
  const rise = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.25, 1, 0.5, 1] },
        };

  return (
    <section className="relative isolate overflow-hidden bg-charcoal-900 text-white" aria-labelledby="page-title">
      <Photo sources={images} alt="" quiet className="absolute inset-0 -z-10 h-full w-full" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(22,24,27,0.94)_0%,rgba(22,24,27,0.78)_55%,rgba(22,24,27,0.45)_100%)]"
      />
      <div className="container-page py-16 md:py-24">
        <motion.nav {...rise(0)} aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-sm text-stone-200/70">
            <li>
              <Link to="/" className="hover:text-white">Home</Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li aria-current="page" className="text-gold-400">{crumb || title}</li>
          </ol>
        </motion.nav>
        {eyebrow && (
          <motion.p
            {...rise(0.08)}
            className="mt-8 font-display text-[12px] font-semibold uppercase tracking-[0.24em] text-stone-200"
          >
            {eyebrow}
          </motion.p>
        )}
        <motion.h1
          id="page-title"
          {...rise(0.15)}
          className="mt-4 max-w-4xl font-condensed text-[3rem] font-extrabold uppercase leading-[0.9] sm:text-6xl lg:text-[5.25rem]"
        >
          {title}
        </motion.h1>
        {intro && (
          <motion.p {...rise(0.25)} className="mt-6 max-w-2xl text-lg text-stone-200/85 md:text-xl">
            {intro}
          </motion.p>
        )}
      </div>
    </section>
  );
}
