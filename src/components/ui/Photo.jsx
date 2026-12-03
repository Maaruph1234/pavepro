import { useState } from "react";
import { Mountain } from "lucide-react";

/*
  Image with ordered fallbacks.
  `sources` is a list of URLs tried in order. If none load, a neutral
  textured panel is shown so the layout never breaks.
*/
export default function Photo({
  sources = [],
  alt,
  className = "",
  imgClassName = "",
  eager = false,
  label,
  quiet = false, // background images: no icon when the photo is missing
}) {
  const list = Array.isArray(sources) ? sources.filter(Boolean) : [sources].filter(Boolean);
  const [index, setIndex] = useState(0);
  const failed = index >= list.length;

  return (
    <div className={`relative overflow-hidden bg-charcoal-800 ${className}`}>
      {!failed ? (
        <img
          key={list[index]}
          src={list[index]}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          decoding="async"
          onError={() => setIndex((i) => i + 1)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="grain absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,#363b43,#14161a_70%)]"
        >
          {!quiet && <div className="flex flex-col items-center gap-2 text-stone-400/70">
            <Mountain aria-hidden="true" className="h-8 w-8" strokeWidth={1.25} />
            {label && (
              <span className="font-display text-[11px] uppercase tracking-[0.2em]">{label}</span>
            )}
          </div>}
        </div>
      )}
    </div>
  );
}
