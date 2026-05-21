export function BackgroundField() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        {/* Base */}
        <div className="absolute inset-0 bg-ink-0" />

        {/* Faint masked grid */}
        <div className="absolute inset-0 grid-faint opacity-[0.45]" />

        {/* Slow light fields */}
        <div
          className="absolute -top-[20vh] left-1/2 h-[80vh] w-[90vw] -translate-x-1/2 rounded-full animate-drift-slower"
          style={{
            background:
              "radial-gradient(closest-side, rgba(160,180,220,0.10), rgba(160,180,220,0) 70%)",
            filter: "blur(48px)",
          }}
        />
        <div
          className="absolute top-[40%] -left-[15%] h-[60vh] w-[60vw] rounded-full animate-drift"
          style={{
            background:
              "radial-gradient(closest-side, rgba(90,120,180,0.09), rgba(90,120,180,0) 72%)",
            filter: "blur(70px)",
            animationDelay: "-14s",
          }}
        />
        <div
          className="absolute bottom-[-15%] right-[-10%] h-[65vh] w-[60vw] rounded-full animate-drift-slow"
          style={{
            background:
              "radial-gradient(closest-side, rgba(220,200,170,0.05), rgba(220,200,170,0) 72%)",
            filter: "blur(80px)",
            animationDelay: "-22s",
          }}
        />

        {/* Top vignette */}
        <div
          className="absolute inset-x-0 top-0 h-[40vh]"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.55), rgba(0,0,0,0) 100%)",
          }}
        />
        {/* Bottom vignette */}
        <div
          className="absolute inset-x-0 bottom-0 h-[40vh]"
          style={{
            background:
              "linear-gradient(0deg, rgba(0,0,0,0.65), rgba(0,0,0,0) 100%)",
          }}
        />
      </div>

      {/* Fixed noise grain */}
      <div className="noise-fixed" aria-hidden />
    </>
  );
}
