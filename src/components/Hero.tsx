import { useEffect, useRef, useState, type CSSProperties } from "react";
import { img, WA } from "../data";

const particles = Array.from({ length: 26 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 3 + ((i * 7) % 6),
  dur: 12 + ((i * 5) % 14),
  delay: -((i * 3) % 20),
}));

export default function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const [rot, setRot] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const on = (e: MouseEvent) => {
      const r = stage.current?.getBoundingClientRect();
      if (!r) return;
      const px = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      const py = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      setRot({ x: -py * 22, y: px * 30 });
    };
    window.addEventListener("mousemove", on);
    return () => window.removeEventListener("mousemove", on);
  }, []);

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden bg-ink pb-16 pt-28">
      {/* ambient glows */}
      <div className="pointer-events-none absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full bg-gold/15 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[32rem] w-[32rem] rounded-full bg-gold-dark/25 blur-[130px]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #ecd28b 1px, transparent 0)",
          backgroundSize: "34px 34px",
        }}
      />
      {/* gold dust */}
      {particles.map((p, i) => (
        <span
          key={i}
          className="pointer-events-none absolute bottom-0 rounded-full bg-gold-light"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animation: `rise ${p.dur}s linear ${p.delay}s infinite`,
            boxShadow: "0 0 10px 2px rgba(236,210,139,.6)",
          }}
        />
      ))}

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.05fr_1fr]">
        <div className="hero-in">
          <div className="inline-flex items-center gap-3 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.3em] text-gold-light backdrop-blur md:text-[11px]">
            <span className="h-1.5 w-1.5 animate-ping rounded-full bg-gold" />
            Manufacturer · Supplier · Exporter
          </div>
          <h1 className="mt-7 font-serif text-5xl leading-[1.02] text-cream sm:text-6xl md:text-7xl xl:text-[5.4rem]">
            Where every
            <br />
            celebration finds its
            <br />
            <span className="gold-text italic">royal setting.</span>
          </h1>
          <p className="mt-7 max-w-xl text-[15px] font-light leading-relaxed text-cream/70 md:text-base">
            <span className="font-script text-2xl text-gold-light">“Zeenat”</span> represents <em>Beauty</em>. From
            hand-finished FRP mandaps and arch backdrops to carnival props and designer furniture — crafted in India,
            trusted by 10k+ clients across the globe.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#collections"
              className="gold-bg rounded-full px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink shadow-xl shadow-gold/25 transition hover:-translate-y-1 hover:shadow-gold/40"
            >
              Explore Collections
            </a>
            <a
              href={WA}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-gold/50 px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-gold-light transition hover:bg-gold/10"
            >
              Get a Quote
            </a>
          </div>
          <div className="mt-12 flex gap-10 border-t border-gold/20 pt-7">
            {[
              ["10k+", "Happy Clients"],
              ["5+", "Export Regions"],
              ["400+", "Designs"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="gold-text font-serif text-4xl font-semibold">{n}</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.25em] text-cream/50">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 3D stage */}
        <div className="relative mx-auto h-[440px] w-full max-w-[520px] sm:h-[560px]" style={{ perspective: 1400 }}>
          <div
            ref={stage}
            className="relative h-full w-full transition-transform duration-300 ease-out"
            style={{ transformStyle: "preserve-3d", transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)` }}
          >
            {/* rotating ornamental rings */}
            <div
              className="spin-slow absolute left-1/2 top-1/2 h-[115%] w-[115%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-gold/40"
              style={{ transform: "translateZ(-80px)" }}
            />
            <div className="spin-rev absolute left-1/2 top-1/2 h-[95%] w-[95%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/25">
              <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 bg-gold" />
              <span className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 bg-gold-light" />
            </div>

            {/* main arch image */}
            <div
              className="ornament-border absolute inset-x-[10%] bottom-[2%] top-[4%] overflow-hidden rounded-t-[999px] rounded-b-3xl shadow-[0_40px_80px_-20px_rgba(0,0,0,.8)]"
              style={{ transform: "translateZ(40px)" }}
            >
              <img src={img.hero} alt="Luxury wedding stage" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            </div>

            {/* floating cards */}
            <div
              className="float absolute -left-2 top-[18%] w-28 overflow-hidden rounded-2xl border border-gold/50 shadow-2xl shadow-black/60 sm:-left-8 sm:w-36"
              style={{ "--z": "120px" } as CSSProperties}
            >
              <img src={img.lamps} alt="Moroccan lamps" className="aspect-[3/4] w-full object-cover" />
              <div className="bg-ink/90 py-1.5 text-center text-[9px] uppercase tracking-[0.2em] text-gold-light">
                Moroccan Lamp
              </div>
            </div>
            <div
              className="float-delay absolute -right-2 bottom-[16%] w-28 overflow-hidden rounded-2xl border border-gold/50 shadow-2xl shadow-black/60 sm:-right-8 sm:w-36"
              style={{ "--z": "150px" } as CSSProperties}
            >
              <img src={img.pillars} alt="FRP pillars" className="aspect-[3/4] w-full object-cover" />
              <div className="bg-ink/90 py-1.5 text-center text-[9px] uppercase tracking-[0.2em] text-gold-light">
                FRP Pillars
              </div>
            </div>
            <div
              className="float absolute bottom-[4%] left-[2%] rounded-xl bg-cream px-4 py-3 shadow-2xl"
              style={{ "--z": "180px", animationDelay: "-3s" } as CSSProperties}
            >
              <div className="font-serif text-xl font-semibold leading-none text-ink">🌍 Worldwide</div>
              <div className="mt-1 text-[9px] uppercase tracking-[0.25em] text-gold-dark">Shipping</div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#marquee"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-gold/70 md:flex"
      >
        Scroll
        <span className="h-10 w-px animate-pulse bg-gradient-to-b from-gold to-transparent" />
      </a>
    </section>
  );
}
