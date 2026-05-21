"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Scene = {
  prompt: string;
  agent: string;
  intent: string;
  surface: string;
  modules: string[];
};

const SCENES: Scene[] = [
  {
    prompt:
      "Read inbound leads, qualify them, draft a reply, and log to the CRM.",
    agent: "sales.intake",
    intent: "qualify · respond · record",
    surface: "Gmail · HubSpot · Slack",
    modules: ["intent.parser", "lead.scoring", "voice.draft", "crm.writer"],
  },
  {
    prompt:
      "Monitor competitor pricing every morning and post a summary to Slack.",
    agent: "research.pricewatch",
    intent: "monitor · summarize · post",
    surface: "Web · Sheets · Slack",
    modules: ["source.crawler", "diff.engine", "brief.composer", "slack.relay"],
  },
  {
    prompt:
      "Triage GitHub issues, tag them, and request reproduction steps when missing.",
    agent: "engineering.triage",
    intent: "classify · tag · request",
    surface: "GitHub · Linear",
    modules: ["issue.reader", "label.policy", "repro.detector", "gh.commenter"],
  },
  {
    prompt:
      "Reply to support tickets in our brand voice and escalate refund requests.",
    agent: "support.frontline",
    intent: "respond · resolve · escalate",
    surface: "Zendesk · Stripe",
    modules: ["voice.model", "policy.router", "refund.gate", "ticket.writer"],
  },
  {
    prompt:
      "Pull weekly metrics, write the investor update, and send for review.",
    agent: "ops.report",
    intent: "collect · narrate · deliver",
    surface: "Postgres · Notion · Mail",
    modules: ["metric.fetch", "narrative.engine", "format.investor", "review.queue"],
  },
];

const TYPE_SPEED = 26;
const PAUSE_AFTER_TYPE = 700;
const STAGE_DURATION = 900;
const HOLD_AFTER_DEPLOY = 2600;
const DELETE_SPEED = 12;

type Phase =
  | "typing"
  | "parsing"
  | "constructing"
  | "deploying"
  | "running"
  | "deleting";

export function PromptTerminal() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<Phase>("typing");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scene = SCENES[sceneIdx];

  useEffect(() => {
    const target = scene.prompt;

    if (phase === "typing") {
      if (text.length < target.length) {
        timer.current = setTimeout(
          () => setText(target.slice(0, text.length + 1)),
          TYPE_SPEED + Math.random() * 18,
        );
      } else {
        timer.current = setTimeout(() => setPhase("parsing"), PAUSE_AFTER_TYPE);
      }
    } else if (phase === "parsing") {
      timer.current = setTimeout(() => setPhase("constructing"), STAGE_DURATION);
    } else if (phase === "constructing") {
      timer.current = setTimeout(() => setPhase("deploying"), STAGE_DURATION + 200);
    } else if (phase === "deploying") {
      timer.current = setTimeout(() => setPhase("running"), STAGE_DURATION);
    } else if (phase === "running") {
      timer.current = setTimeout(() => setPhase("deleting"), HOLD_AFTER_DEPLOY);
    } else {
      if (text.length > 0) {
        timer.current = setTimeout(
          () => setText(text.slice(0, -1)),
          DELETE_SPEED,
        );
      } else {
        setSceneIdx((i) => (i + 1) % SCENES.length);
        setPhase("typing");
      }
    }

    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [text, phase, scene.prompt]);

  const stageState = useMemo(
    () => ({
      parse: phase !== "typing",
      construct:
        phase === "constructing" ||
        phase === "deploying" ||
        phase === "running",
      deploy: phase === "deploying" || phase === "running",
      live: phase === "running",
    }),
    [phase],
  );

  return (
    <div className="relative">
      {/* Outer rail decoration */}
      <div
        aria-hidden
        className="absolute -inset-px rounded-[20px] pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.18), rgba(255,255,255,0) 30%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.04) 100%)",
          WebkitMask:
            "linear-gradient(#000,#000) content-box, linear-gradient(#000,#000)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: "1px",
          borderRadius: "20px",
        }}
      />

      <div className="relative glass-deep hairline rounded-[20px] overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/[0.08]" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/[0.08]" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/[0.08]" />
            </div>
            <span className="font-mono text-[10.5px] tracking-[0.22em] uppercase text-text-tertiary">
              adex<span className="text-text-quiet"> // </span>new agent
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[10.5px] tracking-[0.22em] uppercase text-text-tertiary">
            <span className="hidden sm:inline">
              <span className="text-text-quiet">build </span>
              <span className="text-text-secondary">0.4.1</span>
            </span>
            <span className="hidden sm:inline-block h-3 w-px bg-white/10" />
            <Status phase={phase} />
          </div>
        </div>

        {/* Body */}
        <div className="relative px-5 py-7 sm:px-7 sm:py-8">
          {/* scan line */}
          <div className="scan-line" aria-hidden />

          <div className="eyebrow">describe the workflow</div>

          <div className="mt-3 flex items-start gap-3">
            <span className="mt-1 font-mono text-text-tertiary select-none">›</span>
            <p className="text-text-primary text-[16.5px] sm:text-[18.5px] leading-[1.55] min-h-[2.4em]">
              {text}
              {(phase === "typing" || phase === "deleting") && (
                <span className="caret" aria-hidden />
              )}
            </p>
          </div>

          <div className="mt-6 divider" />

          {/* Construction graph */}
          <div className="mt-6 grid grid-cols-12 gap-3">
            <Field label="agent" value={scene.agent} active={stageState.parse} mono />
            <Field label="intent" value={scene.intent} active={stageState.parse} />
            <Field label="surface" value={scene.surface} active={stageState.construct} mono />
          </div>

          {/* Module assembly */}
          <div className="mt-6">
            <div className="flex items-center justify-between eyebrow">
              <span>composition</span>
              <span className="text-text-quiet">{scene.modules.length} modules</span>
            </div>
            <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {scene.modules.map((m, i) => (
                <ModuleChip
                  key={m + sceneIdx}
                  name={m}
                  active={stageState.construct}
                  delayMs={i * 110}
                />
              ))}
            </div>
          </div>

          {/* Pipeline strip */}
          <div className="mt-7 grid grid-cols-4 gap-1.5 sm:gap-2 text-[9px] sm:text-[10.5px] font-mono uppercase tracking-[0.12em] sm:tracking-[0.22em]">
            <Stage label="parse" active={stageState.parse} />
            <Stage label="construct" active={stageState.construct} />
            <Stage label="deploy" active={stageState.deploy} />
            <Stage label="live" active={stageState.live} signal />
          </div>
        </div>
      </div>
    </div>
  );
}

function Status({ phase }: { phase: Phase }) {
  const map: Record<Phase, { color: string; label: string }> = {
    typing: { color: "bg-white/40", label: "input" },
    parsing: { color: "bg-amber-300/80", label: "parse" },
    constructing: { color: "bg-amber-300/80", label: "compile" },
    deploying: { color: "bg-emerald-400/80", label: "deploy" },
    running: { color: "bg-emerald-400", label: "running" },
    deleting: { color: "bg-white/40", label: "reset" },
  };
  const s = map[phase];
  return (
    <span className="flex items-center gap-2">
      <span className={`h-1.5 w-1.5 rounded-full ${s.color}`} />
      <span className="text-text-secondary">{s.label}</span>
    </span>
  );
}

function Field({
  label,
  value,
  active,
  mono = false,
}: {
  label: string;
  value: string;
  active: boolean;
  mono?: boolean;
}) {
  return (
    <div className="col-span-12 sm:col-span-4 rounded-lg border border-white/[0.05] bg-black/20 px-3 py-2.5">
      <div className="eyebrow">{label}</div>
      <div
        className={`mt-1.5 ${mono ? "font-mono" : ""} text-[13px] leading-tight transition-colors duration-500 ${
          active ? "text-text-primary" : "text-text-quiet"
        }`}
      >
        {value}
      </div>
    </div>
  );
}

function ModuleChip({
  name,
  active,
  delayMs,
}: {
  name: string;
  active: boolean;
  delayMs: number;
}) {
  return (
    <div
      className={`rounded-md border px-2.5 py-2 font-mono text-[10.5px] tracking-[0.04em] transition-all duration-500 ${
        active
          ? "border-white/15 bg-white/[0.03] text-text-secondary"
          : "border-white/[0.05] bg-transparent text-text-quiet"
      }`}
      style={{ transitionDelay: active ? `${delayMs}ms` : "0ms" }}
    >
      <div className="flex items-center justify-between">
        <span>{name}</span>
        <span
          className={`h-1 w-1 rounded-full transition-colors duration-500 ${
            active ? "bg-emerald-400/70" : "bg-white/10"
          }`}
          style={{ transitionDelay: active ? `${delayMs}ms` : "0ms" }}
        />
      </div>
    </div>
  );
}

function Stage({
  label,
  active,
  signal = false,
}: {
  label: string;
  active: boolean;
  signal?: boolean;
}) {
  return (
    <div
      className={`rounded-md border border-white/[0.06] px-1.5 sm:px-2.5 py-2 transition-all duration-500 ${
        active ? "bg-white/[0.03] text-text-secondary" : "text-text-quiet"
      }`}
    >
      <div className="flex items-center justify-between gap-1">
        <span className="truncate">{label}</span>
        <span
          className={`h-1 w-1 rounded-full transition-colors duration-500 shrink-0 ${
            active
              ? signal
                ? "bg-emerald-400 shadow-[0_0_10px_rgba(125,249,199,0.6)]"
                : "bg-text-secondary"
              : "bg-white/10"
          }`}
        />
      </div>
    </div>
  );
}
