"use client";

import { useEffect, useRef } from "react";

export function AnatomyDiagram() {
  const ringRef = useRef<SVGGElement | null>(null);
  const satellitesRef = useRef<SVGGElement | null>(null);
  const innerRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = (now - t0) / 1000;
      if (ringRef.current) {
        ringRef.current.setAttribute(
          "transform",
          `rotate(${(t * 8) % 360} 150 150)`,
        );
      }
      if (satellitesRef.current) {
        satellitesRef.current.setAttribute(
          "transform",
          `rotate(${(-t * 14) % 360} 150 150)`,
        );
      }
      if (innerRef.current) {
        innerRef.current.setAttribute(
          "transform",
          `rotate(${(t * 22) % 360} 150 150)`,
        );
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const rings = [
    { r: 120, label: "policy" },
    { r: 96, label: "surface" },
    { r: 72, label: "memory" },
    { r: 48, label: "reasoning" },
  ];

  const satellites = [
    { deg: 0, signal: true },
    { deg: 60, signal: false },
    { deg: 120, signal: false },
    { deg: 180, signal: true },
    { deg: 240, signal: false },
    { deg: 300, signal: false },
  ];

  const innerDots = [
    { deg: 30, r: 72 },
    { deg: 150, r: 72 },
    { deg: 270, r: 72 },
    { deg: 90, r: 48 },
    { deg: 210, r: 48 },
    { deg: 330, r: 48 },
  ];

  return (
    <div className="relative aspect-square w-full max-w-[440px] mx-auto">
      <div className="absolute inset-0 rounded-2xl hairline glass-deep overflow-hidden">
        <div className="absolute inset-0 grid-tight opacity-[0.18]" />

        {/* glow */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(closest-side, rgba(125,249,199,0.10), rgba(125,249,199,0) 60%)",
            mixBlendMode: "screen",
          }}
        />

        <svg
          viewBox="0 0 300 300"
          className="absolute inset-0 w-full h-full"
          aria-hidden
        >
          <defs>
            <radialGradient id="core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
              <stop offset="55%" stopColor="#EDEEF0" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#EDEEF0" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ring" x1="0" y1="0" x2="300" y2="300">
              <stop offset="0%" stopColor="rgba(255,255,255,0.40)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.06)" />
            </linearGradient>
            <radialGradient id="haloGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(125,249,199,0.45)" />
              <stop offset="60%" stopColor="rgba(125,249,199,0.05)" />
              <stop offset="100%" stopColor="rgba(125,249,199,0)" />
            </radialGradient>
          </defs>

          {/* halo */}
          <circle cx="150" cy="150" r="40" fill="url(#haloGrad)">
            <animate
              attributeName="r"
              values="32;46;32"
              dur="5s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.6;1;0.6"
              dur="5s"
              repeatCount="indefinite"
            />
          </circle>

          {/* rings static + labels */}
          {rings.map((r, i) => (
            <g key={r.label}>
              <circle
                cx="150"
                cy="150"
                r={r.r}
                fill="none"
                stroke="url(#ring)"
                strokeWidth="1"
                strokeDasharray={i === 0 ? "2 4" : "0"}
              />
              <text
                x="150"
                y={150 - r.r - 7}
                textAnchor="middle"
                fontFamily="var(--font-geist-mono)"
                fontSize="9"
                letterSpacing="2"
                fill="rgba(237,238,240,0.55)"
                style={{ textTransform: "uppercase" }}
              >
                {r.label}
              </text>
            </g>
          ))}

          {/* outer ring rotating dash */}
          <g ref={ringRef}>
            <circle
              cx="150"
              cy="150"
              r="120"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1"
              strokeDasharray="2 12"
            />
          </g>

          {/* connecting lines */}
          {satellites.map((s, i) => {
            const rad = (s.deg * Math.PI) / 180;
            const x = 150 + Math.cos(rad) * 120;
            const y = 150 + Math.sin(rad) * 120;
            return (
              <line
                key={i}
                x1="150"
                y1="150"
                x2={x}
                y2={y}
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="0.5"
              />
            );
          })}

          {/* satellites (rotating) */}
          <g ref={satellitesRef}>
            {satellites.map((s, i) => {
              const rad = (s.deg * Math.PI) / 180;
              const x = 150 + Math.cos(rad) * 120;
              const y = 150 + Math.sin(rad) * 120;
              return (
                <g key={i}>
                  {s.signal && (
                    <circle
                      cx={x}
                      cy={y}
                      r="6"
                      fill="rgba(125,249,199,0.18)"
                    >
                      <animate
                        attributeName="r"
                        values="4;9;4"
                        dur="2.4s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        values="0.7;0;0.7"
                        dur="2.4s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}
                  <circle
                    cx={x}
                    cy={y}
                    r="2.6"
                    fill={s.signal ? "#7DF9C7" : "rgba(255,255,255,0.7)"}
                    opacity={s.signal ? "1" : "0.55"}
                  />
                </g>
              );
            })}
          </g>

          {/* inner orbiting dots */}
          <g ref={innerRef}>
            {innerDots.map((d, i) => {
              const rad = (d.deg * Math.PI) / 180;
              const x = 150 + Math.cos(rad) * d.r;
              const y = 150 + Math.sin(rad) * d.r;
              return (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="1.6"
                  fill="rgba(255,255,255,0.65)"
                />
              );
            })}
          </g>

          {/* core */}
          <circle cx="150" cy="150" r="36" fill="url(#core)" />
          <circle
            cx="150"
            cy="150"
            r="14"
            fill="none"
            stroke="rgba(255,255,255,0.7)"
            strokeWidth="1"
          />
          <text
            x="150"
            y="153"
            textAnchor="middle"
            fontFamily="var(--font-geist-mono)"
            fontSize="9"
            letterSpacing="2"
            fill="#050608"
            style={{ textTransform: "uppercase" }}
          >
            intent
          </text>
        </svg>

        <Corner pos="tl" />
        <Corner pos="tr" />
        <Corner pos="bl" />
        <Corner pos="br" />

        <div className="absolute left-4 right-4 bottom-3 flex items-center justify-between font-mono text-[9.5px] tracking-[0.22em] uppercase text-text-quiet">
          <span>agent.composition</span>
          <span className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-emerald-400 animate-breathe" />
            live
          </span>
        </div>
      </div>
    </div>
  );
}

function Corner({ pos }: { pos: "tl" | "tr" | "bl" | "br" }) {
  const map: Record<typeof pos, string> = {
    tl: "top-2 left-2 border-t border-l",
    tr: "top-2 right-2 border-t border-r",
    bl: "bottom-2 left-2 border-b border-l",
    br: "bottom-2 right-2 border-b border-r",
  };
  return (
    <span
      aria-hidden
      className={`absolute h-3 w-3 border-white/30 ${map[pos]}`}
    />
  );
}
