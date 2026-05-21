import { Magnetic } from "./Magnetic";
import { PromptTerminal } from "./PromptTerminal";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section className="relative pt-28 sm:pt-40 lg:pt-44 pb-20 sm:pb-32 lg:pb-36">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 pt-2">
            <Reveal>
              <div className="inline-flex flex-wrap items-center gap-2 sm:gap-2.5 rounded-full hairline chip pl-3 pr-3 py-1.5 max-w-full">
                <span className="relative inline-flex shrink-0">
                  <span className="absolute inset-0 rounded-full bg-emerald-400/60 blur-[3px] animate-breathe" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                <span className="font-mono text-[10px] sm:text-[10.5px] tracking-[0.2em] sm:tracking-[0.22em] uppercase text-text-secondary">
                  Agent generation system
                </span>
                <span className="hidden sm:inline-block h-3 w-px bg-white/10" />
                <span className="hidden sm:inline-block font-mono text-[10.5px] tracking-[0.22em] uppercase text-text-quiet">
                  Private beta · Batch 03
                </span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-7 sm:mt-9 text-display-2xl font-medium text-text-primary">
                Agents are not<br className="hidden sm:block" /> selected. They are
                <span className="text-text-secondary"> generated</span>
                <span className="text-text-primary">.</span>
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-6 sm:mt-8 max-w-[520px] text-text-secondary text-[15px] sm:text-[16px] leading-[1.65]">
                ADEX reads an instruction in plain language and constructs an AI
                worker built specifically for that work. No templates. No
                presets. Each agent exists only because you described it.
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3">
                <Magnetic strength={0.18}>
                  <a
                    href="#access"
                    className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[13.5px] font-medium text-ink-0 transition-transform duration-200 hover:translate-y-[-1px]"
                  >
                    Request access
                    <Arrow />
                  </a>
                </Magnetic>
                <Magnetic strength={0.12}>
                  <a
                    href="#system"
                    className="inline-flex items-center gap-2 rounded-full hairline glass px-5 py-3 text-[13.5px] text-text-secondary hover:text-text-primary transition-colors"
                  >
                    How it works
                    <ArrowDown />
                  </a>
                </Magnetic>
              </div>
            </Reveal>

            <Reveal delay={360}>
              <div className="mt-12 sm:mt-14 grid grid-cols-3 max-w-[480px] gap-0">
                <Stat label="generation" value="≤ 30s" />
                <Stat label="structure" value="unique" />
                <Stat label="runtime" value="continuous" />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pt-6 -mx-1 sm:mx-0">
            <Reveal delay={120}>
              <PromptTerminal />
            </Reveal>
            <Reveal delay={220}>
              <div className="mt-4 sm:mt-5 flex items-center justify-between font-mono text-[10px] sm:text-[10.5px] tracking-[0.22em] uppercase text-text-tertiary">
                <span>Describe → construct → deploy</span>
                <span className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-emerald-400 animate-breathe" />
                  <span>live demo</span>
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="relative pl-3 sm:pl-4">
      <span className="absolute left-0 top-1 bottom-1 w-px bg-white/[0.08]" />
      <div className="font-mono text-[9.5px] sm:text-[10.5px] tracking-[0.18em] sm:tracking-[0.22em] uppercase text-text-quiet">
        {label}
      </div>
      <div className="mt-1.5 text-[14px] sm:text-[15px] tracking-tight text-text-primary">
        {value}
      </div>
    </div>
  );
}

function Arrow() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="M2.5 6H9.5M9.5 6L6.5 3M9.5 6L6.5 9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowDown() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="M6 2.5V9.5M6 9.5L3 6.5M6 9.5L9 6.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
