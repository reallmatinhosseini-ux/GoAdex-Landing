export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06]">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8 pt-14 sm:pt-16 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10">
          <div className="md:col-span-7">
            <div className="font-mono text-[10.5px] sm:text-[11px] tracking-[0.24em] uppercase text-text-tertiary">
              ⌗ adex
            </div>
            <h3 className="mt-4 sm:mt-5 text-display-md font-medium text-text-primary max-w-[640px]">
              An agent for the work,
              <br />
              <span className="text-text-secondary">not a tool to learn.</span>
            </h3>
          </div>
          <div className="md:col-span-5 grid grid-cols-2 gap-6 sm:gap-8">
            <FooterCol
              title="System"
              items={[
                ["How it works", "#system"],
                ["Anatomy", "#anatomy"],
                ["Output", "#output"],
                ["Difference", "#difference"],
              ]}
            />
            <FooterCol
              title="Access"
              items={[
                ["Request access", "#access"],
                ["FAQ", "#faq"],
                ["Contact", "mailto:access@adex.system"],
              ]}
            />
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden border-t border-white/[0.05]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 100%, rgba(255,255,255,0.05), rgba(255,255,255,0) 60%)",
          }}
        />
        <h2
          aria-hidden
          className="select-none text-center font-medium leading-none tracking-[-0.06em] text-transparent py-8 sm:py-10"
          style={{
            fontSize: "clamp(72px, 22vw, 280px)",
            backgroundImage:
              "linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.02))",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          adex
        </h2>

        {/* subtle sheen */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.04) 50%, transparent 100%)",
            mixBlendMode: "overlay",
            animation: "wordmark 18s ease-in-out infinite",
          }}
        />
      </div>

      <div className="mx-auto max-w-[1240px] px-5 lg:px-8 py-5 sm:py-6 border-t border-white/[0.05]">
        <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] sm:text-[10.5px] tracking-[0.2em] sm:tracking-[0.22em] uppercase text-text-quiet">
              © {new Date().getFullYear()} · Agent generation system
            </span>
          </div>
          <div className="flex items-center gap-5 sm:gap-6">
            <span className="flex items-center gap-2 font-mono text-[10px] sm:text-[10.5px] tracking-[0.2em] sm:tracking-[0.22em] uppercase text-text-tertiary">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-breathe" />
              all systems online
            </span>
            <a
              href="#"
              className="font-mono text-[10px] sm:text-[10.5px] tracking-[0.2em] sm:tracking-[0.22em] uppercase text-text-tertiary hover:text-text-primary transition-colors"
            >
              Terms
            </a>
            <a
              href="#"
              className="font-mono text-[10px] sm:text-[10.5px] tracking-[0.2em] sm:tracking-[0.22em] uppercase text-text-tertiary hover:text-text-primary transition-colors"
            >
              Privacy
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes wordmark {
          0%, 100% { transform: translateX(-30%); }
          50% { transform: translateX(30%); }
        }
      `}</style>
    </footer>
  );
}

function FooterCol({
  title,
  items,
}: {
  title: string;
  items: [string, string][];
}) {
  return (
    <div>
      <div className="font-mono text-[10.5px] tracking-[0.24em] uppercase text-text-quiet">
        {title}
      </div>
      <ul className="mt-4 sm:mt-5 space-y-2.5 sm:space-y-3">
        {items.map(([label, href]) => (
          <li key={label}>
            <a
              href={href}
              className="text-[13px] sm:text-[13.5px] text-text-secondary hover:text-text-primary transition-colors"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
