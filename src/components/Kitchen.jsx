import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const notes = [
  { title: "Open flame", text: "Every plate is finished over live fire, so the crust, smoke, and butter stay honest." },
  { title: "Small menu", text: "Three signatures, cooked to order. No filler, no rush, no compromise on the sear." },
  { title: "Night service", text: "The room stays dark on purpose. Light belongs on the plate, the glass, and the table." },
];

export default function Kitchen() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".kitchen-reveal", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 72%" },
      });
      if (!window.matchMedia("(max-width: 768px)").matches) {
        gsap.to(".kitchen-photo", {
          yPercent: -8,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });
      }
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="kitchen" ref={root} className="relative scroll-mt-24 overflow-hidden bg-[#0b0806] py-24 md:py-32">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:grid-cols-2 md:px-10">
        <div>
          <p className="kitchen-reveal text-[11px] tracking-[0.32em] text-ember">OUR KITCHEN</p>
          <h2 className="kitchen-reveal mt-4 font-display text-5xl leading-none md:text-6xl">
            Fire, patience,
            <br />
            and a quiet room.
          </h2>
          <p className="kitchen-reveal mt-6 max-w-md text-sm leading-7 text-muted">
            EMBER is built around three plates and one idea: heat should be visible. The kitchen works in full view of the dining room, with cast iron, oak boards, and a flame that never goes out during service.
          </p>
          <div className="mt-10 space-y-6">
            {notes.map((note) => (
              <div key={note.title} className="kitchen-reveal border-t border-cream/10 pt-4">
                <h3 className="font-display text-2xl">{note.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{note.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="kitchen-reveal relative overflow-hidden">
          <picture>
            <source media="(max-width: 768px)" srcSet="/assets/kitchen-sm.webp" type="image/webp" />
            <source srcSet="/assets/kitchen.webp" type="image/webp" />
            <img
              src="/assets/kitchen.jpg"
              alt="EMBER dining room in warm evening light"
              width={1920}
              height={1080}
              decoding="async"
              loading="lazy"
              className="kitchen-photo h-[420px] w-full object-cover object-center md:h-[560px]"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/35 to-transparent" />
        </div>
      </div>
    </section>
  );
}
