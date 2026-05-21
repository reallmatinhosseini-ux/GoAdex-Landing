const EVENTS = [
  { t: "00:02", a: "support.frontline", s: "resolved 14 tickets · escalated 1" },
  { t: "00:05", a: "research.pricewatch", s: "diff captured · 3 sources" },
  { t: "00:09", a: "engineering.triage", s: "tagged repro-missing · #4821" },
  { t: "00:11", a: "ops.report", s: "weekly metrics composed · queued" },
  { t: "00:14", a: "sales.intake", s: "lead qualified · routed to CRM" },
  { t: "00:18", a: "marketing.exec", s: "post published · engagement logged" },
  { t: "00:21", a: "qa.checkout", s: "deploy verified · 0 regressions" },
  { t: "00:24", a: "support.frontline", s: "voice draft sent · pending review" },
];

export function Marquee() {
  return (
    <section
      aria-hidden
      className="relative border-y border-white/[0.05] py-5 overflow-hidden"
    >
      <div className="flex items-center justify-between px-5 lg:px-8 mb-3">
        <div className="flex items-center gap-3 font-mono text-[10.5px] tracking-[0.24em] uppercase text-text-tertiary">
          <span className="relative inline-flex">
            <span className="absolute inset-0 rounded-full bg-emerald-400/60 blur-[3px] animate-breathe" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          system activity · live
        </div>
        <div className="hidden sm:flex items-center gap-4 font-mono text-[10.5px] tracking-[0.24em] uppercase text-text-quiet">
          <span>region · global</span>
          <span>fleet · 1.4k agents</span>
        </div>
      </div>

      <div className="relative">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10"
          style={{ background: "linear-gradient(90deg, #050608, transparent)" }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10"
          style={{ background: "linear-gradient(-90deg, #050608, transparent)" }}
        />

        <div className="marquee gap-12 will-change-transform">
          {[...EVENTS, ...EVENTS, ...EVENTS].map((e, i) => (
            <Item key={i} t={e.t} a={e.a} s={e.s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Item({ t, a, s }: { t: string; a: string; s: string }) {
  return (
    <span className="flex shrink-0 items-center gap-3 font-mono text-[11.5px] tracking-[0.04em] text-text-tertiary">
      <span className="text-text-quiet">{t}</span>
      <span className="h-1 w-1 rounded-full bg-emerald-400/70" />
      <span className="text-text-secondary">{a}</span>
      <span className="text-text-quiet">›</span>
      <span>{s}</span>
      <span className="text-text-quiet mx-4">·</span>
    </span>
  );
}
