import { Reveal } from "./Reveal";

const LINES = [
  {
    n: "I",
    text: (
      <>
        Software has been
        <span className="text-text-secondary"> selected </span>
        from a shelf.
      </>
    ),
  },
  {
    n: "II",
    text: (
      <>
        Work has been
        <span className="text-text-secondary"> shaped </span>
        around the tool.
      </>
    ),
  },
  {
    n: "III",
    text: (
      <>
        ADEX inverts the order.
        <span className="text-text-secondary"> The work defines the tool.</span>
      </>
    ),
  },
];

export function Manifest() {
  return (
    <section className="relative py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <div className="divider mb-12 sm:mb-20" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-3">
            <Reveal>
              <div className="font-mono text-[11px] tracking-[0.24em] uppercase text-text-tertiary">
                Premise
              </div>
              <p className="mt-3 sm:mt-4 text-[13px] sm:text-[13.5px] leading-[1.7] text-text-tertiary max-w-[260px]">
                Three statements that define the system. Read them once.
              </p>
            </Reveal>
          </div>

          <ol className="lg:col-span-9 space-y-8 sm:space-y-12">
            {LINES.map((line, i) => (
              <Reveal key={line.n} delay={i * 90}>
                <li className="grid grid-cols-[32px_1fr] sm:grid-cols-[64px_1fr] gap-4 sm:gap-10 items-start">
                  <span className="pt-2 sm:pt-3 font-mono text-[10.5px] sm:text-[11px] tracking-[0.24em] uppercase text-text-quiet">
                    {line.n}
                  </span>
                  <p className="text-[24px] sm:text-[36px] lg:text-[44px] leading-[1.12] sm:leading-[1.1] tracking-tighter2 font-medium text-text-primary max-w-[820px]">
                    {line.text}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
