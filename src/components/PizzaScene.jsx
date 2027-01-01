import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { FlameField, SmokeField } from "./Atmosphere.jsx";
import useIsMobile from "../hooks/useIsMobile.js";

export default function PizzaScene({ playKey }) {
  const root = useRef(null);
  const mobile = useIsMobile();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(".pizza-plate", { opacity: 0, y: 24, scale: 0.86 }, { opacity: 1, y: 0, scale: 1, duration: 0.55 })
        .fromTo(".pizza-fire", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4 }, "-=0.2")
        .fromTo(
          ".pizza-final",
          { opacity: 0, y: -100, scale: 1.08, rotate: -5 },
          { opacity: 1, y: 0, scale: 1, rotate: 0, duration: 0.95, ease: "power4.out" },
          "-=0.15"
        )
        .fromTo(".pizza-steam", { opacity: 0 }, { opacity: 1, duration: 0.45 }, "-=0.3");
    }, root);
    return () => ctx.revert();
  }, [playKey]);

  return (
    <div ref={root} className="relative flex h-full min-h-[340px] items-center justify-center">
      <div className="relative flex w-[min(100%,520px)] flex-col items-center pt-8">
        <div className="pizza-steam">
          <SmokeField count={mobile ? 4 : 8} />
        </div>
        <img
          src="/assets/pizza-cutout.webp"
          alt="The Margherita"
          decoding="async"
          className="pizza-final food-cutout relative z-10 w-full object-contain"
        />
        <div className="pizza-plate plate relative z-[5] -mt-10" />
        <div className="pizza-fire plate-fire">
          <FlameField count={mobile ? 7 : 12} />
        </div>
      </div>
    </div>
  );
}
