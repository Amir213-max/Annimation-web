import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { visitInfo } from "../data/menu.js";

gsap.registerPlugin(ScrollTrigger);

export default function Visit() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".visit-reveal", {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="visit" ref={root} className="scroll-mt-24 bg-ink py-24 md:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:grid-cols-[1.1fr_0.9fr] md:px-10">
        <div>
          <p className="visit-reveal text-[11px] tracking-[0.32em] text-ember">VISIT</p>
          <h2 className="visit-reveal mt-4 font-display text-5xl md:text-6xl">Come after dark.</h2>
          <p className="visit-reveal mt-6 max-w-lg text-sm leading-7 text-muted">
            Reservations open for dinner service. Walk-ins are welcome at the bar while the kitchen is still on the flame.
          </p>
        </div>
        <div className="visit-reveal space-y-6 border border-cream/10 bg-panel p-8">
          <div>
            <p className="text-[11px] tracking-[0.24em] text-muted">ADDRESS</p>
            <p className="mt-2 font-display text-2xl">{visitInfo.address}</p>
            <p className="text-sm text-muted">{visitInfo.city}</p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.24em] text-muted">HOURS</p>
            <p className="mt-2 text-sm">{visitInfo.hours}</p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.24em] text-muted">CONTACT</p>
            <p className="mt-2 text-sm">{visitInfo.phone}</p>
            <p className="text-sm text-muted">{visitInfo.email}</p>
          </div>
          <a href="#menu" className="order-btn inline-flex px-5 py-2.5 text-sm">
            Reserve a plate
          </a>
        </div>
      </div>
    </section>
  );
}
