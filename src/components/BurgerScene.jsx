import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { FlameField, SmokeField } from "./Atmosphere.jsx";
import useIsMobile from "../hooks/useIsMobile.js";

const layers = [
  { clip: "inset(74% 0 0 0)", from: 70, rotate: -3 },
  { clip: "inset(56% 0 20% 0)", from: -90, rotate: 4 },
  { clip: "inset(44% 0 34% 0)", from: -120, rotate: -5 },
  { clip: "inset(32% 0 46% 0)", from: -145, rotate: 3 },
  { clip: "inset(20% 0 58% 0)", from: -170, rotate: -4 },
  { clip: "inset(0 0 72% 0)", from: -210, rotate: 2 },
];

export default function BurgerScene({ playKey }) {
  const root = useRef(null);
  const mobile = useIsMobile();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(".burger-glow", { opacity: 0 }, { opacity: 1, duration: 0.55 })
        .fromTo(".burger-plate", { opacity: 0, y: 28, scale: 0.86 }, { opacity: 1, y: 0, scale: 1, duration: 0.6 })
        .fromTo(".burger-fire", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45 }, "-=0.25")
        .fromTo(
          ".burger-layer",
          {
            opacity: 0,
            y: (i) => layers[i].from,
            rotate: (i) => layers[i].rotate,
            scale: 0.96,
          },
          { opacity: 1, y: 0, rotate: 0, scale: 1, duration: 0.62, stagger: 0.12 },
          "-=0.15"
        )
        .fromTo(".burger-final", { opacity: 0, scale: 1.03 }, { opacity: 1, scale: 1, duration: 0.4 }, "-=0.08")
        .to(".burger-layer", { opacity: 0, duration: 0.28 }, "-=0.28")
        .set(".burger-layer", { visibility: "hidden" })
        .fromTo(".burger-smoke", { opacity: 0 }, { opacity: 1, duration: 0.5 }, "-=0.2");
    }, root);
    return () => ctx.revert();
  }, [playKey]);

  return (
    <div ref={root} className="relative flex h-full min-h-[340px] items-center justify-center">
      <div className="burger-glow pointer-events-none absolute h-[78%] w-[78%] rounded-full bg-[radial-gradient(circle,rgba(208,138,58,0.28),transparent_68%)] md:blur-2xl" />
      <div className="relative w-[min(100%,500px)] pt-8">
        <div className="burger-smoke">
          <SmokeField count={mobile ? 4 : 8} />
        </div>
        <div className="relative z-10 mx-auto aspect-[1172/998] w-[86%]">
          {layers.map((layer) => (
            <img
              key={layer.clip}
              src="/assets/burger-cutout.webp"
              alt=""
              decoding="async"
              className="burger-layer absolute inset-0 h-full w-full object-contain"
              style={{ clipPath: layer.clip }}
            />
          ))}
          <img
            src="/assets/burger-cutout.webp"
            alt="The Ember Burger"
            decoding="async"
            className="burger-final food-cutout absolute inset-0 h-full w-full object-contain"
          />
        </div>
        <div className="burger-plate plate relative z-[5] mx-auto -mt-8" />
        <div className="burger-fire plate-fire">
          <FlameField count={mobile ? 7 : 12} />
        </div>
      </div>
    </div>
  );
}
