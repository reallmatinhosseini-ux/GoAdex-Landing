"use client";

import { useState } from "react";
import { submitWaitlist } from "@/lib/formspree";
import { AnimatedNumber } from "./AnimatedNumber";
import { Magnetic } from "./Magnetic";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { Spotlight } from "./Spotlight";

type State = "idle" | "submitting" | "confirmed" | "error";

export function Waitlist() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Enter a valid email address.");
      setState("error");
      return;
    }
    setError(null);
    setState("submitting");
    const res = await submitWaitlist({
      email,
      role,
      source: "adex.landing",
    });
    if (res.ok) {
      setState("confirmed");
    } else {
      setError(res.message);
      setState("error");
    }
  }

  return (
    <section id="access" className="relative py-24 sm:py-32 lg:py-36">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <Spotlight strength={0.10} radius={520}>
          <div className="relative overflow-hidden rounded-[20px] sm:rounded-[24px] hairline-strong glass-deep edge-light">
            <div aria-hidden className="absolute inset-0 grid-tight opacity-[0.08]" />
            <div
              aria-hidden
              className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[60vh] w-[80vw]"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(160,180,220,0.10), rgba(160,180,220,0) 70%)",
                filter: "blur(50px)",
              }}
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 p-6 sm:p-10 lg:p-14">
              <div className="lg:col-span-7">
                <Reveal>
                  <SectionLabel index="§ 05" label="entry point" />
                </Reveal>

                <Reveal delay={80}>
                  <h2 className="mt-5 sm:mt-6 text-display-xl font-medium text-text-primary">
                    Request access.
                  </h2>
                </Reveal>

                <Reveal delay={140}>
                  <p className="mt-5 sm:mt-6 max-w-[460px] text-[14.5px] sm:text-[15px] leading-[1.7] text-text-secondary">
                    Access is granted in small batches. We open the system to
                    teams whose work we can serve well. No persuasion. No
                    marketing. One email when your access is ready.
                  </p>
                </Reveal>

                <Reveal delay={220}>
                  <div className="mt-8 sm:mt-10 grid grid-cols-3 sm:flex sm:items-center sm:gap-6 gap-4">
                    <BatchStat label="batch" value={3} digits={2} />
                    <Divider />
                    <BatchStat
                      label="seats"
                      value={42}
                      suffix=" / 60"
                    />
                    <Divider />
                    <BatchStat label="opens" value="Q3" raw />
                  </div>
                </Reveal>
              </div>

              <div className="lg:col-span-5 lg:pl-6 lg:border-l lg:border-white/[0.05]">
                <Reveal delay={120}>
                  {state !== "confirmed" ? (
                    <form onSubmit={onSubmit} className="space-y-3">
                      <Field
                        id="email"
                        type="email"
                        placeholder="name@company.com"
                        value={email}
                        onChange={(v) => {
                          setEmail(v);
                          if (state === "error") {
                            setState("idle");
                            setError(null);
                          }
                        }}
                        label="email"
                        required
                      />
                      <Field
                        id="role"
                        type="text"
                        placeholder="e.g. Head of Operations"
                        value={role}
                        onChange={setRole}
                        label="role"
                      />
                      <Magnetic strength={0.10} className="block">
                        <button
                          type="submit"
                          disabled={state === "submitting"}
                          className="group mt-1 w-full inline-flex items-center justify-between gap-2 rounded-xl bg-white px-5 py-4 text-[13.5px] font-medium text-ink-0 transition-transform duration-200 hover:translate-y-[-1px] disabled:opacity-60 disabled:translate-y-0"
                        >
                          <span>
                            {state === "submitting"
                              ? "Submitting…"
                              : "Request access"}
                          </span>
                          <Arrow />
                        </button>
                      </Magnetic>
                      {state === "error" && error && (
                        <p className="flex items-center gap-2 font-mono text-[11.5px] tracking-[0.04em] text-text-secondary">
                          <span className="h-1 w-1 rounded-full bg-rose-400" />
                          {error}
                        </p>
                      )}
                      <p className="pt-2 font-mono text-[10px] sm:text-[10.5px] tracking-[0.18em] sm:tracking-[0.22em] uppercase text-text-quiet">
                        No marketing · One email when access opens
                      </p>
                    </form>
                  ) : (
                    <ConfirmationCard email={email} />
                  )}
                </Reveal>
              </div>
            </div>
          </div>
        </Spotlight>
      </div>
    </section>
  );
}

function Divider() {
  return (
    <span
      aria-hidden
      className="hidden sm:inline-block h-8 w-px bg-white/[0.08]"
    />
  );
}

function Field({
  id,
  label,
  placeholder,
  type,
  value,
  onChange,
  required = false,
}: {
  id: string;
  label: string;
  placeholder: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <label
      htmlFor={id}
      className="block rounded-xl border border-white/[0.06] bg-black/25 px-4 py-3 focus-within:border-white/15 transition-colors"
    >
      <span className="font-mono text-[10.5px] tracking-[0.22em] uppercase text-text-quiet">
        {label}
        {required && <span className="text-text-tertiary"> · required</span>}
      </span>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        autoComplete={type === "email" ? "email" : "off"}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full bg-transparent border-0 outline-none ring-0 text-[14.5px] font-mono text-text-primary placeholder:text-text-quiet"
      />
    </label>
  );
}

function BatchStat({
  label,
  value,
  digits,
  suffix = "",
  raw = false,
}: {
  label: string;
  value: number | string;
  digits?: number;
  suffix?: string;
  raw?: boolean;
}) {
  return (
    <div>
      <div className="font-mono text-[10px] sm:text-[10.5px] tracking-[0.18em] sm:tracking-[0.22em] uppercase text-text-quiet">
        {label}
      </div>
      <div className="mt-1 text-[18px] sm:text-[20px] tracking-tight text-text-primary font-medium tabular-nums">
        {raw || typeof value === "string" ? (
          <>{value}</>
        ) : (
          <>
            <AnimatedNumber
              value={value as number}
              format={(n) => {
                const r = Math.round(n);
                return digits ? String(r).padStart(digits, "0") : String(r);
              }}
            />
            {suffix}
          </>
        )}
      </div>
    </div>
  );
}

function ConfirmationCard({ email }: { email: string }) {
  return (
    <div className="rounded-xl border border-white/[0.08] bg-black/25 p-5">
      <div className="flex items-center gap-3">
        <span className="relative inline-flex">
          <span className="absolute inset-0 rounded-full bg-emerald-400/60 blur-[3px]" />
          <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        <span className="font-mono text-[10.5px] tracking-[0.22em] uppercase text-text-secondary">
          received
        </span>
      </div>
      <p className="mt-4 text-[15px] leading-[1.6] text-text-primary">
        We will contact you when your access opens.
      </p>
      <p className="mt-3 font-mono text-[11.5px] text-text-tertiary truncate">
        {email}
      </p>
    </div>
  );
}

function Arrow() {
  return (
    <svg width="13" height="13" viewBox="0 0 12 12" fill="none" aria-hidden>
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
