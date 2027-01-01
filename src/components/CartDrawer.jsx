import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";

export default function CartDrawer({ open, items, onClose, onChangeQty }) {
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close bag"
            className="fixed inset-0 z-[60] bg-black/55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col border-l border-cream/10 bg-[#0d0a08] p-6"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35 }}
          >
            <div className="mb-8 flex items-center justify-between">
              <h2 className="font-display text-3xl">Your order</h2>
              <button type="button" onClick={onClose} aria-label="Close">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-auto">
              {items.length === 0 && (
                <p className="text-sm text-muted">The bag is empty. Choose a plate from the menu.</p>
              )}
              {items.map((item) => (
                <div key={item.key} className="flex items-start justify-between gap-4 border-b border-cream/10 pb-4">
                  <div>
                    <p className="font-display text-xl">{item.title}</p>
                    {item.option && <p className="text-xs tracking-wide text-muted">{item.option}</p>}
                    <p className="mt-1 text-ember">${item.price}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button type="button" className="qty-btn" aria-label={`Decrease ${item.title}`} onClick={() => onChangeQty(item.key, item.qty - 1)}>
                      <Minus size={14} className="mx-auto" />
                    </button>
                    <span className="w-5 text-center text-sm">{item.qty}</span>
                    <button type="button" className="qty-btn" aria-label={`Increase ${item.title}`} onClick={() => onChangeQty(item.key, item.qty + 1)}>
                      <Plus size={14} className="mx-auto" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-cream/10 pt-5">
              <div className="mb-4 flex items-center justify-between text-sm tracking-wide">
                <span>Total</span>
                <span className="font-display text-2xl">${total.toFixed(0)}</span>
              </div>
              <button type="button" className="order-btn w-full py-3 text-sm" disabled={items.length === 0}>
                Place order
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
