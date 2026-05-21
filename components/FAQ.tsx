"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const ITEMS = [
  {
    q: "What is ADEX?",
    a: "An agent generation system. You describe work in plain language and ADEX constructs an AI worker built specifically for that work. Each agent is unique to the instruction that created it.",
  },
  {
    q: "Do I need technical knowledge?",
    a: "No. The system reads natural language. If you can describe the work, you can create an agent. Engineers can extend agents through code if they choose to.",
  },
  {
    q: "How are agents constructed?",
    a: "The system parses your instruction into a structural specification, then assembles the agent — its reasoning, memory, voice, and integrations — to match. Nothing is selected from a template library.",
  },
  {
    q: "Which tools does it connect to?",
    a: "Agents connect to the systems your work depends on — inboxes, ticketing, CRM, internal data, code hosts, messaging. Integrations are added at construction time, only where the work requires them.",
  },
  {
    q: "How is data handled?",
    a: "Inputs and outputs stay scoped to the agent that produced them. Credentials are issued per integration. Nothing is shared across tenants or used to train shared models.",
  },
  {
    q: "What does an agent cost?",
    a: "Pricing is set when an agent is constructed, based on its surface area and runtime profile. There is no per-seat fee. Quoted at access.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 sm:py-32 lg:py-36">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionLabel index="§ 06" label="clarity" />
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-5 sm:mt-6 text-display-lg font-medium text-text-primary">
                Questions.
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-4 sm:mt-5 max-w-[320px] text-[13.5px] sm:text-[14px] leading-[1.7] text-text-secondary">
                Answers stay short. If something is missing, ask when access
                opens.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <a
                href="mailto:access@adex.system"
                className="mt-6 sm:mt-8 inline-flex items-center gap-2 font-mono text-[10.5px] sm:text-[11px] tracking-[0.22em] uppercase text-text-tertiary hover:text-text-primary transition-colors"
              >
                <span className="h-1 w-1 rounded-full bg-white/30" />
                access@adex.system
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={120}>
              <ul className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
                {ITEMS.map((item, i) => {
                  const isOpen = open === i;
                  return (
                    <li key={item.q}>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        className="group flex w-full items-start justify-between gap-4 sm:gap-6 py-5 sm:py-6 text-left"
                      >
                        <span className="flex items-start gap-4 sm:gap-5 flex-1 min-w-0">
                          <span className="font-mono text-[10.5px] sm:text-[11px] tracking-[0.24em] uppercase text-text-quiet w-7 sm:w-10 pt-[5px] shrink-0">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="text-[16px] sm:text-[19px] lg:text-[20px] tracking-tight text-text-primary leading-snug">
                            {item.q}
                          </span>
                        </span>
                        <span
                          className={`mt-1.5 sm:mt-2 inline-flex h-6 w-6 items-center justify-center rounded-full hairline transition-all duration-300 shrink-0 ${
                            isOpen
                              ? "rotate-45 bg-white/[0.04] border-white/15"
                              : ""
                          }`}
                          aria-hidden
                        >
                          <Plus />
                        </span>
                      </button>
                      <div
                        className="grid transition-[grid-template-rows] duration-500 ease-out"
                        style={{
                          gridTemplateRows: isOpen ? "1fr" : "0fr",
                        }}
                      >
                        <div className="overflow-hidden">
                          <p className="pl-[44px] sm:pl-[60px] pr-4 sm:pr-10 pb-6 sm:pb-7 text-[13.5px] sm:text-[14.5px] leading-[1.75] text-text-secondary max-w-[680px]">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Plus() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
      <path
        d="M5 1.5V8.5M1.5 5H8.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
