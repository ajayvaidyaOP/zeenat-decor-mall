import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

export function Tilt({
  children,
  className = "",
  max = 12,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max * 1.4}deg) scale3d(1.03,1.03,1.03)`;
    el.style.setProperty("--gx", `${px * 100}%`);
    el.style.setProperty("--gy", `${py * 100}%`);
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "perspective(900px) rotateX(0) rotateY(0) scale3d(1,1,1)";
  };
  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={leave} className={`tilt relative ${className}`}>
      {children}
      <div className="tilt-glare" />
    </div>
  );
}

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1800;
      const tick = (t: number) => {
        const p = Math.min((t - start) / dur, 1);
        setV(Math.round((1 - Math.pow(1 - p, 3)) * to));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {v.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  accent,
  light = false,
  center = true,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "text-center" : ""}>
      <div className={`flex items-center gap-3 ${center ? "justify-center" : ""}`}>
        <span className="h-px w-10 bg-gold" />
        <span className="text-[11px] font-medium uppercase tracking-[0.35em] text-gold">{eyebrow}</span>
        <span className="h-px w-10 bg-gold" />
      </div>
      <h2 className={`mt-4 font-serif text-4xl leading-tight md:text-6xl ${light ? "text-cream" : "text-ink"}`}>
        {title} <span className="gold-text italic">{accent}</span>
      </h2>
    </Reveal>
  );
}

export function Logo({ light = true }: { light?: boolean }) {
  return (
    <div className="flex flex-col items-center leading-none">
      <span className="gold-text font-script text-4xl">Zeenat</span>
      <span className={`mt-1 text-[8px] font-medium tracking-[0.5em] ${light ? "text-gold-light" : "text-gold-dark"}`}>
        DECOR MALL
      </span>
    </div>
  );
}
