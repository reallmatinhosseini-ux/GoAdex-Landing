"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const LINKS: [string, string][] = [
  ["System", "#system"],
  ["Anatomy", "#anatomy"],
  ["Output", "#output"],
  ["Difference", "#difference"],
  ["FAQ", "#faq"],
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-5 lg:px-8">
          <div
            className={`mt-3 sm:mt-4 flex items-center justify-between rounded-full glass edge-light px-3 sm:px-4 py-2.5 transition-shadow duration-500 ${
              scrolled
                ? "hairline-strong shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]"
                : "hairline"
            }`}
          >
            <Link
              href="/"
              className="flex items-center gap-2.5 text-text-primary"
              aria-label="ADEX"
            >
              <Mark />
              <span className="font-mono text-[12px] tracking-[0.22em] uppercase">
                adex
              </span>
              <span className="hidden md:inline-block h-3 w-px bg-white/10 mx-1.5" />
              <span className="hidden md:inline-block font-mono text-[10.5px] tracking-[0.22em] uppercase text-text-tertiary">
                agent generation
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1 text-[12.5px] text-text-secondary">
              {LINKS.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="relative px-3 py-1.5 rounded-full text-text-secondary hover:text-text-primary transition-colors"
                >
                  {label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              <div className="hidden sm:flex items-center gap-2 pr-1">
                <span className="relative inline-flex">
                  <span className="absolute inset-0 rounded-full bg-emerald-400/60 blur-[3px] animate-breathe" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                <span className="font-mono text-[10.5px] tracking-[0.22em] uppercase text-text-tertiary">
                  online
                </span>
              </div>
              <a
                href="#access"
                className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[12.5px] font-medium text-ink-0 transition-transform duration-200 hover:translate-y-[-1px]"
              >
                Request access
                <ArrowRight />
              </a>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className="lg:hidden relative h-9 w-9 rounded-full hairline grid place-items-center"
              >
                <Burger open={open} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile sheet */}
      <div
        className={`fixed inset-0 z-30 lg:hidden transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-ink-0/85 backdrop-blur-2xl"
          onClick={() => setOpen(false)}
        />
        <div className="relative h-full flex flex-col pt-24 px-5">
          <nav className="flex flex-col gap-1">
            {LINKS.map(([label, href], i) => (
              <a
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="group flex items-center justify-between border-b border-white/[0.05] py-4 text-text-primary"
                style={{
                  transitionDelay: `${i * 40}ms`,
                  opacity: open ? 1 : 0,
                  transform: open ? "translateY(0)" : "translateY(8px)",
                  transition:
                    "opacity 500ms cubic-bezier(0.22,1,0.36,1), transform 500ms cubic-bezier(0.22,1,0.36,1)",
                }}
              >
                <span className="flex items-center gap-4">
                  <span className="font-mono text-[10.5px] tracking-[0.24em] uppercase text-text-quiet">
                    0{i + 1}
                  </span>
                  <span className="text-[22px] tracking-tight">{label}</span>
                </span>
                <ArrowRight />
              </a>
            ))}
          </nav>

          <div className="mt-auto pb-10">
            <a
              href="#access"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-full bg-white px-5 py-4 text-[14px] font-medium text-ink-0"
            >
              Request access
              <ArrowRight />
            </a>
            <div className="mt-5 flex items-center justify-between font-mono text-[10.5px] tracking-[0.22em] uppercase text-text-tertiary">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-breathe" />
                online
              </span>
              <span>agent generation system</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Mark() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
      <defs>
        <linearGradient id="mg" x1="0" y1="0" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="rgba(255,255,255,0.35)" />
          <stop offset="1" stopColor="rgba(255,255,255,0.05)" />
        </linearGradient>
      </defs>
      <rect x="1.5" y="1.5" width="19" height="19" rx="5" stroke="url(#mg)" />
      <path
        d="M6.5 15L11 6L15.5 15"
        stroke="#EDEEF0"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M8.4 11.7H13.6" stroke="#EDEEF0" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="M2.5 6H9.5M9.5 6L6.5 3M9.5 6L6.5 9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Burger({ open }: { open: boolean }) {
  return (
    <span aria-hidden className="relative block h-3 w-4">
      <span
        className="absolute left-0 right-0 h-px bg-text-primary transition-all duration-300"
        style={{
          top: open ? "6px" : "2px",
          transform: open ? "rotate(45deg)" : "rotate(0)",
        }}
      />
      <span
        className="absolute left-0 right-0 h-px bg-text-primary transition-all duration-300"
        style={{
          bottom: open ? "6px" : "2px",
          transform: open ? "rotate(-45deg)" : "rotate(0)",
        }}
      />
    </span>
  );
}
