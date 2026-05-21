import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const ROWS = [
  { axis: "Form", left: "Fixed systems", right: "Generated structure" },
  { axis: "Method", left: "Prebuilt templates", right: "Workflow-native agent" },
  { axis: "Operation", left: "Manual configuration", right: "Adaptive execution" },
  { axis: "Boundary", left: "Shared, generic surface", right: "Scoped to the work" },
];

export function Difference() {
  return (
    <section id="difference" className="relative py-24 sm:py-32 lg:py-36">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <Reveal>
          <SectionLabel index="§ 04" label="contrast" />
        </Reveal>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          <Reveal delay={80} className="lg:col-span-8">
            <h2 className="text-display-xl font-medium text-text-primary">
              Not a tool you pick.
              <br />
              <span className="text-text-secondary">A worker that is made.</span>
            </h2>
          </Reveal>
          <Reveal delay={140} className="lg:col-span-4">
            <p className="text-[14px] leading-[1.7] text-text-secondary max-w-[340px]">
              The distinction matters because it changes who adapts. Either the
              tool conforms to the work — or the work conforms to the tool.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 sm:mt-16">
          <div className="grid grid-cols-2 sm:grid-cols-[120px_1fr_1fr] lg:grid-cols-[140px_1fr_1fr] gap-px items-end">
            <div className="hidden sm:block pb-3">
              <span className="font-mono text-[10.5px] tracking-[0.24em] uppercase text-text-quiet">
                axis
              </span>
            </div>
            <div className="px-4 sm:px-5 pb-3">
              <span className="font-mono text-[10px] sm:text-[10.5px] tracking-[0.22em] sm:tracking-[0.24em] uppercase text-text-quiet">
                conventional
              </span>
            </div>
            <div className="px-4 sm:px-5 pb-3">
              <span className="font-mono text-[10px] sm:text-[10.5px] tracking-[0.22em] sm:tracking-[0.24em] uppercase text-text-primary">
                adex
              </span>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden hairline">
            <div
              aria-hidden
              className="absolute top-0 bottom-0 w-px bg-white/[0.06]"
              style={{ left: "50%" }}
            />

            {ROWS.map((row, i) => (
              <Reveal key={row.axis} delay={i * 70}>
                <div className="grid grid-cols-2 sm:grid-cols-[120px_1fr_1fr] lg:grid-cols-[140px_1fr_1fr] items-stretch border-b border-white/[0.05] last:border-b-0 bg-ink-100/45 backdrop-blur-sm">
                  <div className="hidden sm:flex items-center px-4 sm:px-5 py-5 sm:py-6 font-mono text-[10.5px] sm:text-[11px] tracking-[0.22em] uppercase text-text-tertiary">
                    {row.axis}
                  </div>
                  <div className="flex items-center px-4 sm:px-5 py-5 sm:py-6 text-[14.5px] sm:text-[17px] text-text-secondary">
                    <span className="line-through decoration-white/15 decoration-[1.5px]">
                      {row.left}
                    </span>
                  </div>
                  <div className="flex items-center px-4 sm:px-5 py-5 sm:py-6 text-[14.5px] sm:text-[17px] text-text-primary">
                    <span className="mr-3 inline-block h-1 w-1 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(125,249,199,0.7)] shrink-0" />
                    {row.right}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
