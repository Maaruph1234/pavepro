import { DotLottieReact, setWasmUrl } from "@lottiefiles/dotlottie-react";

// Serve the animation engine from this site instead of a third-party CDN.
// If you upgrade @lottiefiles/dotlottie-react, copy the matching file again:
//   cp node_modules/@lottiefiles/dotlottie-web/dist/dotlottie-player.wasm public/lottie/
setWasmUrl("/lottie/dotlottie-player.wasm");

/* Same construction crane animation used on the Voltix Global website. */
export const LOTTIES = {
  construction: "https://lottie.host/e6a385ba-f606-4ebf-8000-3dcd1b1b6f90/TkO3mIw2bL.json",
};

export default function LottieBox({ src = LOTTIES.construction, height = "100%", className = "" }) {
  return (
    <div className={className} style={{ width: "100%", height }} aria-hidden="true">
      <DotLottieReact src={src} loop autoplay style={{ width: "100%", height: "100%" }} />
    </div>
  );
}
