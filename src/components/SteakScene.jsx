import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { FlameField, SmokeField } from "./Atmosphere.jsx";
import useIsMobile from "../hooks/useIsMobile.js";

export default function SteakScene({ playKey }) {
  const root = useRef(null);
  const mobile = useIsMobile();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(".steak-pan", { opacity: 0, y: 36, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.55 })
        .fromTo(".steak-fire", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4 }, "-=0.2")
        .fromTo(
          ".steak-cut",
          { opacity: 0, y: -180, rotate: -8, scale: 1.08 },
          { opacity: 1, y: 0, rotate: 0, scale: 1, duration: 1.05, ease: "power4.out" },
          "-=0.05"
        )
        .fromTo(".steak-smoke", { opacity: 0 }, { opacity: 1, duration: 0.4 }, "-=0.35");
    }, root);
    return () => ctx.revert();
  }, [playKey]);

  return (
    <div ref={root} className="relative flex h-full min-h-[340px] items-center justify-center">
      <div className="relative flex w-[min(100%,500px)] flex-col items-center pt-10">
        <div className="steak-smoke">
          <SmokeField count={mobile ? 4 : 8} />
        </div>
        <img
          src="/assets/steak-cutout.webp"
          alt="The Signature Ribeye"
          decoding="async"
          className="steak-cut food-cutout relative z-20 w-[84%] object-contain"
        />
        <div className="steak-pan skillet relative z-10 -mt-16" />
        <div className="steak-fire plate-fire">
          <FlameField count={mobile ? 8 : 13} />
        </div>
      </div>
    </div>
  );
}
