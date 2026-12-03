import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Shuffle, Volume2, VolumeX } from "lucide-react";
import Reveal from "./ui/Reveal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";
import SocialIcon from "./ui/SocialIcon.jsx";
import { updateVideos } from "../data/socialPosts.js";

const VISIBLE_DEPTH = 4;
const FALLBACK_ADVANCE_MS = 7000; // used when a video can't play

/*
  Stacked video cards that switch by themselves (same pattern as the MYK site).
  The top video plays muted; when it ends, the next card moves to the front.
*/
export default function SocialUpdates() {
  const [order, setOrder] = useState(() => updateVideos.map((_, i) => i));
  const [muted, setMuted] = useState(true);
  const [inView, setInView] = useState(false);
  const [failed, setFailed] = useState({});
  const stackRef = useRef(null);

  const shuffle = useCallback((direction = 1) => {
    setOrder((prev) => {
      if (prev.length < 2) return prev;
      if (direction === 1) {
        const [first, ...rest] = prev;
        return [...rest, first];
      }
      return [prev[prev.length - 1], ...prev.slice(0, -1)];
    });
  }, []);

  // Only play while the section is on screen
  useEffect(() => {
    const el = stackRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const topItem = updateVideos[order[0]];
  const topFailed = topItem && failed[topItem.id];

  // If the top video can't play, keep the stack moving on a timer
  useEffect(() => {
    if (!inView || !topFailed || updateVideos.length < 2) return;
    const t = setTimeout(() => shuffle(1), FALLBACK_ADVANCE_MS);
    return () => clearTimeout(t);
  }, [inView, topFailed, order, shuffle]);

  if (!updateVideos.length) return null;
  const single = updateVideos.length === 1;

  return (
    <section
      id="updates"
      aria-labelledby="updates-title"
      className="grain relative overflow-hidden bg-charcoal-900 py-24 text-white md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_400px_at_50%_35%,rgba(231,171,12,0.14),transparent_70%)]"
      />
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Our Updates"
          title="From Our Updates"
          intro="On site and on the road with the PavePro team."
          tone="dark"
          align="center"
          id="updates-title"
        />

        <Reveal delay={0.1}>
          <div ref={stackRef} className="relative mx-auto mt-14 aspect-[9/16] w-full max-w-[340px]">
            {order.map((videoIndex, stackPos) => {
              if (stackPos >= VISIBLE_DEPTH) return null;
              const item = updateVideos[videoIndex];
              const isTop = stackPos === 0;
              return (
                <motion.div
                  key={item.id}
                  layout
                  className={`absolute inset-0 overflow-hidden rounded-[2rem] border border-white/10 bg-charcoal-800 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.8)] ${
                    isTop ? "" : "pointer-events-none"
                  }`}
                  animate={{
                    scale: 1 - stackPos * 0.05,
                    y: stackPos * 16,
                    rotate: stackPos === 0 ? 0 : stackPos % 2 === 0 ? 3 - stackPos : -(3 - stackPos),
                    opacity: 1 - stackPos * 0.18,
                    zIndex: VISIBLE_DEPTH - stackPos,
                  }}
                  initial={false}
                  transition={{ type: "spring", stiffness: 260, damping: 26 }}
                  aria-hidden={isTop ? undefined : "true"}
                >
                  {failed[item.id] ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={isTop ? 0 : -1}
                      className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_50%_30%,#2b2f35,#16181b_70%)] text-white/80 hover:text-white"
                    >
                      <SocialIcon name="TikTok" className="h-10 w-10" />
                      <span className="font-display text-sm font-semibold">Watch on TikTok</span>
                    </a>
                  ) : (
                    <StackVideo
                      src={item.src}
                      poster={item.poster}
                      active={isTop && inView}
                      muted={muted}
                      loop={single}
                      eager={isTop}
                      onEnded={() => shuffle(1)}
                      onError={() => setFailed((f) => ({ ...f, [item.id]: true }))}
                    />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-900/50 via-transparent to-transparent" />
                  {isTop && !failed[item.id] && (
                    <button
                      type="button"
                      onClick={() => setMuted((m) => !m)}
                      aria-label={muted ? "Turn sound on" : "Turn sound off"}
                      className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-black/60"
                    >
                      {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>

          {!single && (
            <div className="mt-12 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => shuffle(-1)}
                aria-label="Previous video"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => shuffle(1)}
                className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-2.5 font-display text-sm font-semibold backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <Shuffle className="h-4 w-4" />
                Shuffle
              </button>
              <button
                type="button"
                onClick={() => shuffle(1)}
                aria-label="Next video"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function StackVideo({ src, poster, active, muted, loop, eager, onEnded, onError }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = muted;
  }, [muted]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (active) {
      const p = el.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } else {
      el.pause();
    }
  }, [active]);

  return (
    <video
      ref={ref}
      className="h-full w-full object-cover"
      src={src}
      poster={poster}
      muted
      loop={loop}
      playsInline
      preload={eager ? "auto" : "metadata"}
      onEnded={onEnded}
      onError={onError}
    />
  );
}
