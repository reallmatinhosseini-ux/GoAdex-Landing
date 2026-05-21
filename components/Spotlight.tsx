"use client";

import { useRef } from "react";

export function Spotlight({
  children,
  className = "",
  strength = 0.18,
  radius = 360,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  radius?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  function onMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
    el.style.setProperty("--mo", "1");
  }
  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--mo", "0");
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`relative ${className}`}
      style={
        {
          "--mx": "50%",
          "--my": "50%",
          "--mo": "0",
        } as React.CSSProperties
      }
    >
      {children}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: "var(--mo)",
          background: `radial-gradient(${radius}px circle at var(--mx) var(--my), rgba(255,255,255,${strength}), transparent 65%)`,
          mixBlendMode: "soft-light",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: "calc(var(--mo) * 0.6)",
          background: `radial-gradient(${radius * 0.6}px circle at var(--mx) var(--my), rgba(255,255,255,0.06), transparent 70%)`,
        }}
      />
    </div>
  );
}
