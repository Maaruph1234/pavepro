import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import Photo from "./ui/Photo.jsx";
import Button from "./ui/Button.jsx";
import { heroImages, products } from "../data/products.js";
import { lazy, Suspense } from "react";

// Loaded separately so the animation player does not slow the first paint
const LottieBox = lazy(() => import("./ui/LottieBox.jsx"));

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.25, 1, 0.5, 1] },
        };

  return (
    <section
            aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100svh-62px)] flex-col overflow-hidden bg-charcoal-900 text-white md:min-h-[calc(100svh-96px)]"
    >
      <motion.div
        className="absolute inset-0 -z-10"
        initial={reduce ? false : { scale: 1.08 }}
        animate={reduce ? undefined : { scale: 1 }}
        transition={{ duration: 2.4, ease: [0.25, 1, 0.5, 1] }}
      >
        <Photo
          sources={heroImages}
          alt="Quarry with stockpiles of crushed stone and aggregate"
          eager
          quiet
          className="h-full w-full"
        />
      </motion.div>
      {/* Overlays keep text readable on any photo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(17,19,23,0.92)_0%,rgba(17,19,23,0.72)_45%,rgba(17,19,23,0.25)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(17,19,23,0.95)_0%,rgba(17,19,23,0)_40%)]"
      />

      <div className="container-page grid flex-1 items-center gap-12 py-16 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-8">
        <motion.div {...rise(0.1)} className="mb-7 flex items-center gap-3">
          <span className="font-display text-[12px] font-semibold uppercase tracking-[0.24em] text-stone-200">
            Construction &amp; Quarry Materials Supply
          </span>
        </motion.div>

        <motion.h1
          id="hero-title"
          {...rise(0.2)}
          className="max-w-4xl font-condensed text-[2.9rem] font-extrabold uppercase leading-[0.9] min-[400px]:text-[3.3rem] sm:text-7xl lg:text-[6.5rem]"
        >
          Building Foundations.
          <span className="block text-gold-400">Supplying Progress.</span>
        </motion.h1>

        <motion.p {...rise(0.35)} className="mt-7 max-w-xl text-lg text-stone-200/90 md:text-xl">
          Your trusted partner for quality construction materials, quarry products and
          aggregate supply. Delivering materials that keep projects moving.
        </motion.p>

        <motion.div {...rise(0.5)} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button to="/products" size="lg" arrow>
            Explore Our Products
          </Button>
          <Button to="/contact" size="lg" variant="outlineLight">
            Request a Quote
          </Button>
        </motion.div>
        </div>

        {/* Crane animation card (same Lottie as the Voltix site) */}
        <motion.div {...rise(0.6)} className="lg:col-span-4">
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[linear-gradient(150deg,rgba(22,24,27,0.82),rgba(185,136,6,0.38))] p-3 backdrop-blur-md">
            <Suspense fallback={<div className="h-[150px] sm:h-[190px] lg:h-[260px]" />}>
              <LottieBox className="h-[150px] sm:h-[190px] lg:h-[260px]" />
            </Suspense>
            <span className="absolute bottom-4 left-4 rounded-full border border-white/25 bg-white/10 px-4 py-2 font-display text-[12px] font-semibold text-white backdrop-blur-md">
              From Quarry to Site
            </span>
          </div>
        </motion.div>
      </div>

      {/* Material index strip: says what PavePro supplies at a glance */}
      <div className="border-t border-white/15 bg-charcoal-900/60 backdrop-blur-sm">
        <ul className="container-page no-scrollbar flex overflow-x-auto">
          {products.map((p, i) => (
            <li key={p.id} className="flex-1 border-white/15 [&:not(:first-child)]:border-l">
              <Link
                to={`/products#product-${p.id}`}
                className="group flex min-w-[150px] items-baseline gap-3 px-4 py-5 transition-colors hover:bg-white/5 md:px-6"
              >
                <span className="font-display text-[11px] font-semibold tabular-nums text-gold-400">
                  0{i + 1}
                </span>
                <span className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-white/90 group-hover:text-white">
                  {p.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
