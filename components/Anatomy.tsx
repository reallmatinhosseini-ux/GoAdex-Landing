import { AnatomyDiagram } from "./AnatomyDiagram";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

type Layer = {
  id: string;
  title: string;
  detail: string;
  body: string;
};

const LAYERS: Layer[] = [
  {
    id: "intent",
    title: "Intent",
    detail: "parsed from instruction",
    body: "Your sentence is decomposed into goals, constraints, and observable success conditions. This becomes the agent's contract.",
  },
  {
    id: "reasoning",
    title: "Reasoning",
    detail: "constructed per agent",
    body: "A reasoning loop is shaped to the task — what to attend to, when to ask, when to act, when to stop.",
  },
  {
    id: "memory",
    title: "Memory",
    detail: "scoped to the agent",
    body: "Persistent state for the work it owns. Nothing is shared across tenants. Recall is filtered by relevance and recency.",
  },
  {
    id: "surface",
    title: "Surface",
    detail: "integrations on demand",
    body: "Connections to the systems the work depends on — inbox, ticketing, repo, ledger. Added at construction, scoped narrowly.",
  },
  {
    id: "policy",
    title: "Policy",
    detail: "boundaries and escalations",
    body: "Hard limits, approval gates, and human-in-the-loop triggers. The agent escalates ambiguity instead of guessing.",
  },
];

export function Anatomy() {
  return (
    <section id="anatomy" className="relative py-24 sm:py-32 lg:py-36">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <Reveal>
          <SectionLabel index="§ 02" label="anatomy" />
        </Reveal>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          <Reveal delay={80} className="lg:col-span-8">
            <h2 className="text-display-xl font-medium text-text-primary">
              Inside a generated agent.
              <br />
              <span className="text-text-secondary">Five layers, assembled for the work.</span>
            </h2>
          </Reveal>
          <Reveal delay={140} className="lg:col-span-4">
            <p className="text-[14px] leading-[1.7] text-text-secondary max-w-[340px]">
              Nothing is generic. The contents of each layer are produced from
              your instruction — and no two agents share the same composition.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 order-1">
            <Reveal>
              <AnatomyDiagram />
            </Reveal>
          </div>

          <div className="lg:col-span-7 order-2">
            <ol className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
              {LAYERS.map((layer, i) => (
                <Reveal key={layer.id} delay={120 + i * 70}>
                  <li className="py-5 sm:py-7">
                    <div className="grid grid-cols-[40px_1fr] sm:grid-cols-[56px_180px_1fr] gap-3 sm:gap-6 items-start">
                      <span className="font-mono text-[11px] tracking-[0.24em] uppercase text-text-quiet pt-[3px]">
                        L/{String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <div className="text-[17px] sm:text-[18px] tracking-tight text-text-primary font-medium">
                          {layer.title}
                        </div>
                        <div className="mt-1 font-mono text-[10.5px] tracking-[0.18em] uppercase text-text-tertiary">
                          {layer.detail}
                        </div>
                      </div>
                      <p className="hidden sm:block text-[14px] leading-[1.7] text-text-secondary max-w-[520px]">
                        {layer.body}
                      </p>
                    </div>
                    <p className="block sm:hidden mt-3 pl-[52px] text-[13.5px] leading-[1.7] text-text-secondary">
                      {layer.body}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
