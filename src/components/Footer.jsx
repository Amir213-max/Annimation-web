import FlameLogo from "./FlameLogo.jsx";

export default function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-[#080605] py-10">
      <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center md:px-10">
        <div className="flex items-center gap-2">
          <FlameLogo className="h-7 w-7" />
          <div>
            <p className="font-display tracking-[0.28em]">EMBER</p>
            <p className="text-[11px] tracking-[0.2em] text-muted">RESTAURANT</p>
          </div>
        </div>
        <p className="text-xs tracking-wide text-muted">Flame-seared plates. After-dark dining.</p>
        <div className="flex gap-6 text-[11px] tracking-[0.22em] text-cream/70">
          <a href="#menu">MENU</a>
          <a href="#kitchen">KITCHEN</a>
          <a href="#visit">VISIT</a>
        </div>
      </div>
    </footer>
  );
}
