import { useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import FlameLogo from "./FlameLogo.jsx";

const links = [
  { href: "#menu", label: "MENU" },
  { href: "#kitchen", label: "OUR KITCHEN" },
  { href: "#visit", label: "VISIT" },
];

export default function Header({ cartCount, onOpenCart }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-5 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-cream">
          <FlameLogo className="h-7 w-7" />
          <span className="font-display text-[22px] tracking-[0.28em]">EMBER</span>
        </a>

        <nav className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="ember-underline text-[11px] font-medium tracking-[0.28em] text-cream/90"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            className="relative rounded-full p-2 text-cream/90 transition hover:text-ember-hot"
            aria-label="Open order bag"
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-ember px-1 text-[10px] text-ink">
                {cartCount}
              </span>
            )}
          </button>
          <button
            type="button"
            className="rounded-full p-2 text-cream md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <div className="mx-5 h-px bg-cream/15 md:mx-10" />

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-5 mt-3 flex flex-col gap-4 border border-cream/10 bg-panel/95 p-5 md:hidden"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-xs tracking-[0.28em] text-cream"
              >
                {link.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
