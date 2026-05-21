import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { Spotlight } from "./Spotlight";

const STEPS = [
  {
    n: "01",
    title: "Describe",
    state: "input",
    body: "Write the work in plain language. One sentence. Any domain. The system treats your instruction as the specification.",
    metric: ["≈ 1 sentence", "any language"],
    glyph: <GlyphLine />,
  },
  {
    n: "02",
    title: "Construct",
    state: "compile",
    body: "Intent is parsed into a structural plan. Reasoning, memory, voice, and integrations are assembled to match the request.",
    metric: ["12–30s", "structurally unique"],
    glyph: <GlyphNode />,
  },
  {
    n: "03",
    title: "Run",
    state: "runtime",
    body: "The agent executes continuously inside your systems. It adapts to inputs, escalates ambiguity, and reports state.",
    metric: ["continuous", "audit log"],
    glyph: <GlyphPulse />,
  },
];

export function HowItWorks() {
  return (
    <section id="system" className="relative py-24 sm:py-32 lg:py-36">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <Reveal>
          <SectionLabel index="§ 01" label="system flow" />
        </Reveal>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          <Reveal delay={80} className="lg:col-span-8">
            <h2 className="text-display-xl font-medium text-text-primary">
              Three states.
              <br />
              <span className="text-text-secondary">From sentence to system.</span>
            </h2>
          </Reveal>
          <Reveal delay={140} className="lg:col-span-4">
            <p className="text-[14px] leading-[1.7] text-text-secondary max-w-[340px]">
              Every agent passes through the same three transitions. The
              structure produced at each step is unique to the instruction.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-12 sm:mt-16 lg:mt-20">
          <div
            aria-hidden
            className="hidden md:block absolute left-[8%] right-[8%] top-1/2 -translate-y-1/2 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.10) 12%, rgba(255,255,255,0.16) 50%, rgba(255,255,255,0.10) 88%, transparent)",
            }}
          />

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.05] rounded-2xl overflow-hidden hairline">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={120 + i * 90}>
                <Spotlight strength={0.08} radius={340}>
                  <div className="relative bg-ink-100/65 backdrop-blur-sm p-6 sm:p-8 lg:p-10 h-full min-h-[300px] sm:min-h-[340px] flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] tracking-[0.24em] uppercase text-text-tertiary">
                          {s.n}
                        </span>
                        <span className="font-mono text-[10.5px] tracking-[0.22em] uppercase text-text-quiet">
                          {s.state}
                        </span>
                      </div>
                      <h3 className="mt-8 sm:mt-10 text-[24px] sm:text-[28px] tracking-tight font-medium text-text-primary">
                        {s.title}
                      </h3>
                      <p className="mt-3 max-w-[320px] text-[13.5px] sm:text-[14px] leading-[1.65] text-text-secondary">
                        {s.body}
                      </p>
                    </div>

                    <div className="mt-8 sm:mt-10 flex items-end justify-between gap-4">
                      <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] sm:text-[10.5px] tracking-[0.16em] sm:tracking-[0.18em] uppercase text-text-tertiary">
                        {s.metric.map((m) => (
                          <span key={m} className="flex items-center gap-1.5">
                            <span className="h-1 w-1 rounded-full bg-white/20" />
                            {m}
                          </span>
                        ))}
                      </div>
                      <div className="opacity-80 shrink-0">{s.glyph}</div>
                    </div>

                    <span
                      aria-hidden
                      className="hidden md:block absolute -top-[1px] left-1/2 -translate-x-1/2 h-[3px] w-[3px] rounded-full bg-white/30"
                    />
                  </div>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function GlyphLine() {
  return (
    <svg width="64" height="36" viewBox="0 0 72 40" fill="none" aria-hidden>
      <path d="M2 20H70" stroke="rgba(255,255,255,0.20)" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="2" cy="20" r="2.4" fill="#EDEEF0" />
      <circle cx="70" cy="20" r="2.4" fill="rgba(255,255,255,0.22)" />
    </svg>
  );
}

function GlyphNode() {
  return (
    <svg width="64" height="36" viewBox="0 0 72 40" fill="none" aria-hidden>
      <path
        d="M2 20H22M50 20H70"
        stroke="rgba(255,255,255,0.20)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <rect
        x="22"
        y="8"
        width="28"
        height="24"
        rx="4"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="1.1"
      />
      <path
        d="M28 14V26M36 14V26M44 14V26"
        stroke="#EDEEF0"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <circle cx="2" cy="20" r="2.4" fill="rgba(255,255,255,0.22)" />
      <circle cx="70" cy="20" r="2.4" fill="rgba(255,255,255,0.22)" />
    </svg>
  );
}

function GlyphPulse() {
  return (
    <svg width="64" height="36" viewBox="0 0 72 40" fill="none" aria-hidden>
      <path
        d="M2 20H20L26 10L34 30L42 14L48 22L52 20H70"
        stroke="#EDEEF0"
        strokeWidth="1.3"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx="70" cy="20" r="3" fill="#EDEEF0" />
      <circle cx="70" cy="20" r="6" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
    </svg>
  );
}
