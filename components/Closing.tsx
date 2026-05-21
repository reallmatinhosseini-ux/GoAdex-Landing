import { Magnetic } from "./Magnetic";
import { Reveal } from "./Reveal";

export function Closing() {
  return (
    <section className="relative py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8 text-center">
        <Reveal>
          <span className="font-mono text-[10.5px] sm:text-[11px] tracking-[0.24em] uppercase text-text-tertiary">
            ⌗ closing
          </span>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="mt-8 sm:mt-10 text-display-xl font-medium text-text-primary max-w-[920px] mx-auto leading-[1.04]">
            This already exists.
            <br />
            <span className="text-text-secondary">
              We are showing you access to it.
            </span>
          </h2>
        </Reveal>

        <Reveal delay={160}>
          <div className="mt-10 sm:mt-12 flex items-center justify-center">
            <Magnetic strength={0.18}>
              <a
                href="#access"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[13.5px] font-medium text-ink-0 transition-transform duration-200 hover:translate-y-[-1px]"
              >
                Request access
                <Arrow />
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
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
