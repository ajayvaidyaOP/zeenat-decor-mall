import { useState, type CSSProperties } from "react";
import { Counter, Logo, Reveal, SectionTitle, Tilt } from "./ui";
import { collections, countries, FB, img, INSTA, PHONE, WA, YT } from "../data";

/* ---------- Marquee ---------- */
export function Marquee() {
  const items = [
    "Manufacturer",
    "Supplier",
    "Exporter",
    ...countries.map((c) => `${c.flag} ${c.name}`),
    "Bulk Orders Welcome",
    "Worldwide Shipping",
  ];
  const row = [...items, ...items];
  return (
    <div id="marquee" className="overflow-hidden border-y border-gold/30 bg-cocoa py-5">
      <div className="marquee flex items-center gap-12">
        {row.concat(row).map((t, i) => (
          <div key={i} className="flex items-center gap-12 whitespace-nowrap">
            <span className="font-serif text-xl italic text-gold-light md:text-2xl">{t}</span>
            <span className="text-gold">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Collections ---------- */
export function Collections() {
  return (
    <section id="collections" className="relative bg-cream px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="Our Collections" title="Crafted for" accent="grand celebrations" />
        <Reveal delay={100}>
          <p className="mx-auto mt-5 max-w-2xl text-center text-sm font-light leading-relaxed text-ink/60 md:text-base">
            Elegant design, premium finish and long-lasting durability — every piece is made in-house for weddings,
            receptions, banquets, resorts and events.
          </p>
        </Reveal>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" style={{ perspective: 1200 }}>
          {collections.map((c, i) => (
            <Reveal key={c.title} delay={(i % 4) * 100}>
              <Tilt className="group overflow-hidden rounded-[1.6rem] bg-ink shadow-xl shadow-ink/20">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={c.img}
                    alt={c.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-[1200ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-gold/60 bg-ink/60 px-3 py-1 text-[9px] uppercase tracking-[0.25em] text-gold-light backdrop-blur">
                    {c.tag}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5" style={{ transform: "translateZ(40px)" }}>
                    <div className="mb-3 h-px w-8 bg-gold transition-all duration-500 group-hover:w-16" />
                    <h3 className="font-serif text-2xl text-cream">{c.title}</h3>
                    <p className="mt-1 text-xs font-light tracking-wide text-cream/60">{c.sub}</p>
                  </div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 3D Showcase Ring ---------- */
export function Showcase() {
  const items = [img.hero, img.arch, img.mandap, img.pillars, img.lamps, img.vases, img.chairs, img.fountain];
  const [w, h] = [200, 280];
  return (
    <section id="showcase" className="relative overflow-hidden bg-ink py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[120px]" />
      <SectionTitle light eyebrow="360° Showcase" title="A gallery that" accent="never stops moving" />
      <p className="relative mx-auto mt-5 max-w-xl px-5 text-center text-sm font-light text-cream/60">
        Hover to pause and admire the details.
      </p>
      <div className="ring-scene relative mt-20 flex h-[380px] items-center justify-center md:h-[420px]">
        <div
          className="ring relative h-full w-full"
          style={{ "--n": items.length, "--cw": `${w}px`, "--ch": `${h}px` } as CSSProperties}
        >
          {items.map((src, i) => (
            <div key={i} className="ring-card" style={{ "--i": i } as CSSProperties}>
              <div className="ornament-border h-full w-full overflow-hidden rounded-t-[100px] rounded-b-2xl bg-cocoa shadow-2xl shadow-black/70">
                <img src={src} alt="Zeenat decor" className="h-full w-full object-cover" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */
export function About() {
  const stats: [number, string, string][] = [
    [10000, "+", "Happy clients"],
    [400, "+", "Designs crafted"],
    [5, "+", "Export regions"],
    [100, "%", "In-house made"],
  ];
  return (
    <section id="about" className="relative overflow-hidden bg-sand px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto max-w-md" style={{ perspective: 1200 }}>
            <div className="absolute -inset-4 rotate-3 rounded-[2rem] border border-gold/50" />
            <Tilt className="overflow-hidden rounded-[2rem] shadow-2xl shadow-ink/30" max={8}>
              <img src={img.arch} alt="Arch backdrop" className="aspect-[4/5] w-full object-cover" />
            </Tilt>
            <div className="float absolute -bottom-8 -right-4 w-44 overflow-hidden rounded-2xl border-4 border-sand shadow-2xl md:-right-12 md:w-52">
              <img src={img.mandap} alt="Mandap" className="aspect-square w-full object-cover" />
            </div>
            <div className="absolute -left-5 top-10 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-ink text-center shadow-2xl">
              <span className="gold-text font-serif text-3xl font-semibold">Est.</span>
              <span className="text-[8px] uppercase tracking-[0.25em] text-cream/60">Pvt Ltd</span>
            </div>
          </div>
        </Reveal>
        <div>
          <SectionTitle center={false} eyebrow="About Zeenat" title="Beauty, handcrafted" accent="in every detail" />
          <Reveal delay={150}>
            <p className="mt-7 text-[15px] font-light leading-relaxed text-ink/70">
              Zeenat Decor Impex Pvt Ltd is a leading manufacturer, supplier and exporter of premium décor — from
              traditional FRP mandaps and Rajasthani heritage backdrops to modern arch stages, hanging décor, carnival
              props and designer furniture.
            </p>
            <p className="mt-4 text-[15px] font-light leading-relaxed text-ink/70">
              With a showroom, a dedicated factory and an interior studio (<em>Zeenat Design Studio</em>), we deliver
              customisable sizes, finishes and themes for wedding planners, event decorators and banquets worldwide.
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-5">
            {stats.map(([n, s, l], i) => (
              <Reveal key={l} delay={i * 100}>
                <div className="rounded-2xl border border-gold/30 bg-cream/70 p-5 backdrop-blur transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="gold-text font-serif text-4xl font-semibold md:text-5xl">
                    <Counter to={n} suffix={s} />
                  </div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.25em] text-ink/50">{l}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Why us ---------- */
export function Why() {
  const f = [
    ["◈", "Premium FRP Finish", "Lightweight, durable and beautifully detailed for long-lasting use."],
    ["✦", "Custom Size & Design", "Tailored dimensions, colours and themes to match your event."],
    ["❖", "Bulk Orders Welcome", "In-house manufacturing built for planners, decorators & wholesalers."],
    ["✈", "Worldwide Shipping", "Secure export packing and doorstep delivery across the globe."],
    ["❂", "Traditional Craftsmanship", "South Indian, Rajasthani, Mughal & Kerala styles by skilled artisans."],
    ["♛", "Event Ready", "Ideal for weddings, receptions, haldi, mehandi, sangeet & banquets."],
  ];
  return (
    <section className="relative bg-cream px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="Why Zeenat" title="The mark of" accent="finest décor" />
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3" style={{ perspective: 1000 }}>
          {f.map(([ic, t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 100}>
              <Tilt className="h-full rounded-3xl border border-gold/25 bg-white/70 p-8 shadow-lg shadow-gold/5 backdrop-blur" max={8}>
                <div
                  className="gold-bg flex h-14 w-14 items-center justify-center rounded-2xl text-2xl text-ink shadow-lg shadow-gold/30"
                  style={{ transform: "translateZ(40px)" }}
                >
                  {ic}
                </div>
                <h3 className="mt-6 font-serif text-2xl text-ink">{t}</h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-ink/60">{d}</p>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Export ---------- */
export function Export() {
  return (
    <section id="export" className="relative overflow-hidden bg-ink px-5 py-24 md:px-8 md:py-32">
      <div className="pointer-events-none absolute -right-32 top-0 h-[30rem] w-[30rem] rounded-full bg-gold/10 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div>
          <SectionTitle light center={false} eyebrow="Global Reach" title="Trusted by" accent="international buyers" />
          <Reveal delay={120}>
            <p className="mt-6 max-w-lg text-[15px] font-light leading-relaxed text-cream/65">
              Beautifully crafted décor shipped to wedding planners and event decorators worldwide. Bulk orders, custom
              sizes and dedicated export support — all under one roof.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {countries.map((c) => (
                <span
                  key={c.name}
                  className="flex items-center gap-2 rounded-full border border-gold/40 bg-gold/5 px-4 py-2 text-sm text-cream/90 transition hover:-translate-y-1 hover:bg-gold/15"
                >
                  <span className="text-xl">{c.flag}</span>
                  {c.name}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
        {/* spinning globe-ish */}
        <Reveal>
          <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center">
            <div className="spin-slow absolute inset-0 rounded-full border border-dashed border-gold/40" />
            <div className="spin-rev absolute inset-8 rounded-full border border-gold/30" />
            <div className="absolute inset-16 rounded-full border border-gold/20" />
            {countries.map((c, i) => {
              const a = (i / countries.length) * Math.PI * 2 - Math.PI / 2;
              return (
                <div
                  key={c.name}
                  className="absolute flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-cocoa text-3xl shadow-xl"
                  style={{ left: `${50 + Math.cos(a) * 46}%`, top: `${50 + Math.sin(a) * 46}%`, transform: "translate(-50%,-50%)" }}
                >
                  {c.flag}
                </div>
              );
            })}
            <div className="float flex h-44 w-44 flex-col items-center justify-center rounded-full bg-gradient-to-br from-cocoa to-ink text-center shadow-[0_0_60px_rgba(201,162,75,.35)] ring-1 ring-gold/60">
              <span className="text-5xl">🌍</span>
              <span className="mt-2 text-[10px] uppercase tracking-[0.3em] text-gold-light">Worldwide</span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-gold-light">Export</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Process ---------- */
export function Process() {
  const steps = [
    ["01", "Enquire", "Share your theme, size and quantity on call or WhatsApp."],
    ["02", "Design", "Our studio prepares designs, finishes and colour options."],
    ["03", "Craft", "Artisans handcraft every piece in our own factory."],
    ["04", "Deliver", "Export-grade packing and worldwide shipping."],
  ];
  return (
    <section id="process" className="bg-sand px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="How it works" title="From idea to" accent="doorstep" />
        <div className="relative mt-16 grid gap-8 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-gold to-transparent md:block" />
          {steps.map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 130}>
              <div className="group relative text-center">
                <div className="relative mx-auto flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-ink font-serif text-2xl text-gold-light shadow-xl ring-4 ring-sand transition duration-500 group-hover:scale-110 group-hover:[transform:rotateY(180deg)]">
                  {n}
                </div>
                <h3 className="mt-6 font-serif text-2xl">{t}</h3>
                <p className="mx-auto mt-2 max-w-[16rem] text-sm font-light text-ink/60">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */
export function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", msg: "" });
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Zeenat Decor, I am ${form.name} (${form.phone}). ${form.msg}`;
    window.open(`${WA}?text=${encodeURIComponent(text)}`, "_blank");
  };
  const field =
    "w-full rounded-xl border border-gold/30 bg-white/5 px-5 py-4 text-sm text-cream placeholder:text-cream/40 outline-none transition focus:border-gold focus:bg-white/10";
  return (
    <section id="contact" className="relative overflow-hidden bg-ink px-5 py-24 md:px-8 md:py-32">
      <div className="pointer-events-none absolute -left-32 bottom-0 h-[30rem] w-[30rem] rounded-full bg-gold/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl">
        <SectionTitle light eyebrow="Get in touch" title="Let's create something" accent="extraordinary" />
        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="ornament-border h-full rounded-3xl bg-gradient-to-br from-cocoa to-ink p-8 md:p-12">
              <Logo />
              <h3 className="mt-8 font-serif text-3xl text-cream">Rajvinder Kaur</h3>
              <p className="text-xs uppercase tracking-[0.3em] text-gold">Zeenat Decor Impex Pvt Ltd</p>
              <div className="mt-8 space-y-5">
                <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="group flex items-center gap-4">
                  <span className="pulse-ring flex h-12 w-12 items-center justify-center rounded-full bg-gold text-lg text-ink">☎</span>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.25em] text-cream/50">Call / WhatsApp</div>
                    <div className="font-serif text-2xl text-cream transition group-hover:text-gold-light">{PHONE}</div>
                  </div>
                </a>
                <a href={INSTA} target="_blank" rel="noreferrer" className="group flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 text-gold-light">◎</span>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.25em] text-cream/50">Instagram</div>
                    <div className="text-cream transition group-hover:text-gold-light">@zeenatdecor_mall</div>
                  </div>
                </a>
                <a href={YT} target="_blank" rel="noreferrer" className="group flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 text-gold-light">▶</span>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.25em] text-cream/50">YouTube</div>
                    <div className="text-cream transition group-hover:text-gold-light">Zeenat Group of Industries</div>
                  </div>
                </a>
              </div>
              <div className="mt-10 flex flex-wrap gap-2">
                {["Showroom", "Factory", "Carnival Props", "Chair & Couch", "Interior Studio"].map((t) => (
                  <span key={t} className="rounded-full border border-gold/30 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-cream/60">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <form onSubmit={send} className="space-y-5 rounded-3xl border border-gold/20 bg-white/[0.03] p-8 backdrop-blur md:p-12">
              <h3 className="font-serif text-3xl text-cream">Request a quote</h3>
              <input required className={field} placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input required className={field} placeholder="Phone / WhatsApp" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              <textarea required rows={5} className={field} placeholder="Tell us what you need — product, quantity, country…" value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} />
              <button className="gold-bg w-full rounded-full py-4 text-xs font-semibold uppercase tracking-[0.25em] text-ink shadow-xl shadow-gold/20 transition hover:-translate-y-1">
                Send on WhatsApp →
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
export function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-ink px-5 py-10 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <Logo />
        <p className="text-center text-xs font-light tracking-wide text-cream/50">
          © {new Date().getFullYear()} Zeenat Decor Impex Pvt Ltd · Manufacturer · Supplier · Exporter
        </p>
        <div className="flex gap-5 text-xs uppercase tracking-[0.2em] text-gold-light">
          <a href={INSTA} target="_blank" rel="noreferrer" className="hover:text-white">Instagram</a>
          <a href={FB} target="_blank" rel="noreferrer" className="hover:text-white">Facebook</a>
          <a href={YT} target="_blank" rel="noreferrer" className="hover:text-white">YouTube</a>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Floating WhatsApp ---------- */
export function FloatingWA() {
  return (
    <a
      href={WA}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      className="pulse-ring fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-2xl text-white shadow-2xl transition hover:scale-110"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.300 1.200-1.800 1.200-.5.100-1.100.100-1.800-.1-.4-.1-.9-.3-1.600-.6-2.800-1.200-4.600-4-4.700-4.200-.1-.2-1.100-1.500-1.100-2.800s.7-2 1-2.300c.2-.3.500-.3.700-.3h.5c.2 0 .4 0 .6.500l.8 1.900c.1.200.1.300 0 .5l-.3.400-.4.400c-.1.200-.3.300-.1.600.2.300.7 1.200 1.500 1.900 1 .9 1.900 1.200 2.200 1.300.3.100.4.100.6-.1l.8-1c.2-.3.400-.2.600-.1l1.800.9c.3.100.5.200.5.300.1.200.1.800-.1 1.400Z"/></svg>
    </a>
  );
}
