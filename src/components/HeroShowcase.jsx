import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Minus, Plus } from "lucide-react";
import { categories } from "../data/menu.js";
import BurgerScene from "./BurgerScene.jsx";
import PizzaScene from "./PizzaScene.jsx";
import SteakScene from "./SteakScene.jsx";
import useIsMobile from "../hooks/useIsMobile.js";

export default function HeroShowcase({ onAdd }) {
  const [active, setActive] = useState("burgers");
  const [qty, setQty] = useState(1);
  const [doneness, setDoneness] = useState("Medium rare");
  const [playKey, setPlayKey] = useState(0);
  const mobile = useIsMobile();

  const item = useMemo(() => categories.find((c) => c.id === active), [active]);

  const switchCategory = (id) => {
    setActive(id);
    setQty(1);
    setPlayKey((k) => k + 1);
  };

  return (
    <section id="menu" className="relative min-h-svh scroll-mt-0 overflow-hidden bg-ink pt-24 md:pt-28">
      <img
        src="/assets/stage-bg.webp"
        alt=""
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[center_68%]"
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(7,5,4,0.72)_0%,rgba(7,5,4,0.28)_38%,rgba(7,5,4,0.08)_62%,rgba(7,5,4,0.22)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(120,52,18,0.18),transparent_55%)]" />
      <div className="vignette" />

      <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col px-5 md:px-10">
        <div className="mb-6 flex items-center justify-center gap-5 text-[11px] tracking-[0.28em] text-cream/80 md:gap-8">
          {categories.map((cat, index) => (
            <div key={cat.id} className="flex items-center gap-5 md:gap-8">
              {index > 0 && <span className="text-cream/25">|</span>}
              <button
                type="button"
                onClick={() => switchCategory(cat.id)}
                className={`ember-underline pb-1 ${active === cat.id ? "is-active text-cream" : "text-cream/55"}`}
              >
                {cat.tab}
              </button>
            </div>
          ))}
        </div>

        <div className="hero-stage grid items-center gap-4 md:grid-cols-[0.9fr_1.1fr] md:gap-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45 }}
              className="order-2 max-w-md pb-8 md:order-1 md:pb-0"
            >
              <h1 className="font-display text-5xl leading-[0.95] text-cream md:text-7xl">
                {item.title.split(" ").slice(0, 2).join(" ")}
                <br />
                {item.title.split(" ").slice(2).join(" ")}
              </h1>
              <p className="mt-5 text-sm tracking-wide text-muted md:text-base">{item.description}</p>
              {item.detail && <p className="mt-1 text-sm text-muted">{item.detail}</p>}
              <p className="mt-5 font-display text-4xl text-cream">${item.price}</p>

              {item.options && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.options.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setDoneness(option)}
                      className={`border px-3 py-1.5 text-xs tracking-wide ${
                        doneness === option
                          ? "border-cream bg-cream text-ink"
                          : "border-cream/20 text-cream/80"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {item.id === "burgers" && (
                  <div className="flex items-center border border-cream/20">
                    <button type="button" className="qty-btn border-0" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                      <Minus size={14} className="mx-auto" />
                    </button>
                    <span className="w-8 text-center text-sm">{qty}</span>
                    <button type="button" className="qty-btn border-0" aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)}>
                      <Plus size={14} className="mx-auto" />
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  className="order-btn px-6 py-2.5 text-sm"
                  onClick={() =>
                    onAdd({
                      ...item,
                      qty,
                      option: item.options ? doneness : null,
                    })
                  }
                >
                  Add to order
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="relative order-1 min-h-[340px] overflow-visible md:order-2 md:min-h-[520px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${active}-${playKey}`}
                initial={mobile ? { opacity: 0, y: 16 } : { opacity: 0, scale: 1.04, filter: "blur(8px)" }}
                animate={mobile ? { opacity: 1, y: 0 } : { opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={mobile ? { opacity: 0, y: -10 } : { opacity: 0, scale: 0.96, filter: "blur(10px)" }}
                transition={{ duration: mobile ? 0.35 : 0.5 }}
                className="h-full"
              >
                {active === "burgers" && <BurgerScene playKey={playKey} />}
                {active === "pizza" && <PizzaScene playKey={playKey} />}
                {active === "steaks" && <SteakScene playKey={playKey} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <a href="#kitchen" className="mb-6 flex justify-center text-cream/50" aria-label="Scroll to kitchen">
          <ChevronDown className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}
