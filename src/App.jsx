import { useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import HeroShowcase from "./components/HeroShowcase.jsx";
import Kitchen from "./components/Kitchen.jsx";
import Visit from "./components/Visit.jsx";
import Footer from "./components/Footer.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import usePauseOffscreen from "./hooks/usePauseOffscreen.js";

export default function App() {
  usePauseOffscreen("#menu");
  const [cartOpen, setCartOpen] = useState(false);
  const [items, setItems] = useState([]);

  const cartCount = useMemo(() => items.reduce((sum, item) => sum + item.qty, 0), [items]);

  const addItem = (product) => {
    const key = `${product.id}-${product.option || "std"}`;
    setItems((prev) => {
      const found = prev.find((item) => item.key === key);
      if (found) {
        return prev.map((item) => (item.key === key ? { ...item, qty: item.qty + product.qty } : item));
      }
      return [...prev, { key, title: product.title, price: product.price, qty: product.qty, option: product.option }];
    });
    setCartOpen(true);
  };

  const changeQty = (key, qty) => {
    setItems((prev) =>
      qty <= 0 ? prev.filter((item) => item.key !== key) : prev.map((item) => (item.key === key ? { ...item, qty } : item))
    );
  };

  return (
    <div id="top" className="min-h-screen bg-ink text-cream">
      <div className="grain" />
      <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />
      <HeroShowcase onAdd={addItem} />
      <Kitchen />
      <Visit />
      <Footer />
      <CartDrawer open={cartOpen} items={items} onClose={() => setCartOpen(false)} onChangeQty={changeQty} />
    </div>
  );
}
