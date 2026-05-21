import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { Spotlight } from "./Spotlight";

type Output = {
  id: string;
  title: string;
  desc: string;
  prompt: string;
  surface: string;
  cadence: string;
};

const FEATURED: Output = {
  id: "support",
  title: "Customer support agent",
  desc: "Responds in your voice across channels. Triages, resolves, and escalates with judgment that reflects your policy.",
  prompt: "Reply to inbound tickets and escalate refunds over $200.",
  surface: "Zendesk · Intercom · Stripe",
  cadence: "live · streaming",
};

const OUTPUTS: Output[] = [
  {
    id: "content",
    title: "Content generation",
    desc: "Drafts shaped by your brief, sources, and editorial standards.",
    prompt: "Draft the weekly newsletter from new blog posts.",
    surface: "Notion · WordPress",
    cadence: "weekly",
  },
  {
    id: "research",
    title: "Research agent",
    desc: "Gathers, structures, and verifies against named sources.",
    prompt: "Track three competitors and summarize releases.",
    surface: "Web · Sheets · Slack",
    cadence: "daily",
  },
  {
    id: "ops",
    title: "Operations agent",
    desc: "Reconciliations, status checks, and quiet internal handoffs.",
    prompt: "Reconcile invoices against the ledger.",
    surface: "Stripe · QuickBooks",
    cadence: "hourly",
  },
  {
    id: "inbox",
    title: "Inbox handling",
    desc: "Reads, classifies, and replies to mail based on your rules.",
    prompt: "Classify mail. Draft replies. Hold sensitive items.",
    surface: "Gmail · Outlook",
    cadence: "live",
  },
  {
    id: "marketing",
    title: "Marketing execution",
    desc: "Schedules, ships, and measures campaigns inside your stack.",
    prompt: "Publish weekly posts and report engagement.",
    surface: "X · LinkedIn · Buffer",
    cadence: "weekly",
  },
  {
    id: "qa",
    title: "QA agent",
    desc: "Runs structured probes against changes and reports drift.",
    prompt: "Verify checkout after each deploy.",
    surface: "Playwright · GitHub",
    cadence: "on-deploy",
  },
];

export function Capabilities() {
  return (
    <section id="output" className="relative py-24 sm:py-32 lg:py-36">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <Reveal>
          <SectionLabel index="§ 03" label="output space" />
        </Reveal>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          <Reveal delay={80} className="lg:col-span-8">
            <h2 className="text-display-xl font-medium text-text-primary">
              Results, not tools.
              <br />
              <span className="text-text-secondary">Each agent is created on request.</span>
            </h2>
          </Reveal>
          <Reveal delay={140} className="lg:col-span-4">
            <p className="text-[14px] leading-[1.7] text-text-secondary max-w-[340px]">
              The examples below describe outputs the system has produced. None
              are templates. None are shipped by default.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-px bg-white/[0.05] rounded-2xl overflow-hidden hairline">
          <Reveal className="lg:col-span-12">
            <Spotlight strength={0.10} radius={520}>
              <FeaturedCard o={FEATURED} />
            </Spotlight>
          </Reveal>

          {OUTPUTS.map((o, i) => (
            <Reveal
              key={o.id}
              delay={80 + (i % 3) * 80}
              className="md:col-span-6 lg:col-span-4"
            >
              <Spotlight strength={0.08} radius={360}>
                <OutputCard o={o} />
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedCard({ o }: { o: Output }) {
  return (
    <article className="relative bg-ink-100/70 backdrop-blur-sm overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 100% 0%, rgba(255,255,255,0.05), rgba(255,255,255,0) 60%)",
        }}
      />
      <div className="relative grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 p-6 sm:p-8 lg:p-10">
        <div className="md:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[10.5px] tracking-[0.24em] uppercase text-text-tertiary">
              featured / {o.id}
            </span>
            <span className="h-3 w-px bg-white/10" />
            <span className="flex items-center gap-2 font-mono text-[10.5px] tracking-[0.22em] uppercase text-text-tertiary">
              <span className="h-1 w-1 rounded-full bg-emerald-400 animate-breathe" />
              {o.cadence}
            </span>
          </div>
          <h3 className="mt-6 sm:mt-7 text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.05] tracking-tighter2 font-medium text-text-primary max-w-[520px]">
            {o.title}
          </h3>
          <p className="mt-3 max-w-[520px] text-[14.5px] sm:text-[15px] leading-[1.65] text-text-secondary">
            {o.desc}
          </p>
        </div>

        <div className="md:col-span-5 flex flex-col justify-end gap-3 sm:gap-4">
          <div className="rounded-lg border border-white/[0.06] bg-black/30 px-4 py-3.5">
            <div className="eyebrow">instruction</div>
            <p className="mt-2 font-mono text-[12px] sm:text-[12.5px] leading-[1.6] text-text-secondary">
              <span className="text-text-quiet mr-1.5">›</span>
              {o.prompt}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Meta label="surface" value={o.surface} />
            <Meta label="status" value="3 instances live" signal />
          </div>
        </div>
      </div>
    </article>
  );
}

function OutputCard({ o }: { o: Output }) {
  return (
    <article className="group relative bg-ink-100/65 backdrop-blur-sm p-6 sm:p-7 h-full min-h-[260px] sm:min-h-[280px] flex flex-col justify-between transition-colors duration-500 hover:bg-ink-100/85">
      <div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10.5px] tracking-[0.24em] uppercase text-text-tertiary">
            agent / {o.id}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-white/15 group-hover:bg-emerald-400/80 transition-colors duration-500" />
        </div>
        <h3 className="mt-6 sm:mt-7 text-[19px] sm:text-[20px] tracking-tight font-medium text-text-primary leading-snug">
          {o.title}
        </h3>
        <p className="mt-2.5 text-[13.5px] leading-[1.65] text-text-secondary">
          {o.desc}
        </p>
      </div>

      <div className="mt-6 sm:mt-7 space-y-3">
        <div className="rounded-md border border-white/[0.05] bg-black/20 px-3 py-2.5">
          <p className="font-mono text-[11.5px] leading-[1.5] text-text-tertiary">
            <span className="text-text-quiet mr-1.5">›</span>
            {o.prompt}
          </p>
        </div>
        <div className="flex items-center justify-between gap-3 font-mono text-[10px] sm:text-[10.5px] tracking-[0.16em] sm:tracking-[0.18em] uppercase text-text-quiet">
          <span className="truncate">{o.surface}</span>
          <span className="shrink-0">{o.cadence}</span>
        </div>
      </div>
    </article>
  );
}

function Meta({
  label,
  value,
  signal = false,
}: {
  label: string;
  value: string;
  signal?: boolean;
}) {
  return (
    <div className="rounded-lg border border-white/[0.06] bg-black/20 px-3 py-2.5">
      <div className="eyebrow flex items-center gap-1.5">
        {signal && (
          <span className="h-1 w-1 rounded-full bg-emerald-400 animate-breathe" />
        )}
        {label}
      </div>
      <div className="mt-1.5 text-[12px] sm:text-[12.5px] font-mono text-text-secondary leading-tight">
        {value}
      </div>
    </div>
  );
}
