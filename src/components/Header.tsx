import { useEffect, useState } from "react";
import { Logo } from "./ui";
import { PHONE } from "../data";

const links = [
  ["Collections", "#collections"],
  ["Showcase", "#showcase"],
  ["About", "#about"],
  ["Export", "#export"],
  ["Process", "#process"],
  ["Contact", "#contact"],
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "bg-ink/90 py-2 shadow-2xl shadow-black/30 backdrop-blur-xl" : "py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#top" aria-label="Zeenat Decor Mall">
          <Logo />
        </a>
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map(([l, h]) => (
            <a
              key={h}
              href={h}
              className="group relative text-[12px] font-medium uppercase tracking-[0.2em] text-cream/80 transition hover:text-gold-light"
            >
              {l}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>
        <a
          href={`tel:${PHONE.replace(/\s/g, "")}`}
          className="gold-bg hidden rounded-full px-6 py-2.5 text-[12px] font-semibold uppercase tracking-widest text-ink shadow-lg shadow-gold/20 transition hover:scale-105 lg:block"
        >
          {PHONE}
        </a>
        <button
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          aria-label="Menu"
        >
          <span className={`h-px w-6 bg-gold-light transition ${open ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`h-px w-6 bg-gold-light transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-px w-6 bg-gold-light transition ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </div>
      <div className={`overflow-hidden transition-all duration-500 lg:hidden ${open ? "max-h-96" : "max-h-0"}`}>
        <div className="flex flex-col gap-1 px-5 pb-5 pt-3">
          {links.map(([l, h]) => (
            <a
              key={h}
              href={h}
              onClick={() => setOpen(false)}
              className="border-b border-gold/10 py-3 text-sm uppercase tracking-[0.25em] text-cream/80"
            >
              {l}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
