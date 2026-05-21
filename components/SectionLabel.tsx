export function SectionLabel({
  index,
  label,
  align = "left",
}: {
  index: string;
  label: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`flex items-center gap-3 font-mono text-[11px] tracking-[0.24em] uppercase text-text-tertiary ${
        align === "center" ? "justify-center" : ""
      }`}
    >
      <span className="text-text-quiet">{index}</span>
      <span className="h-px w-10 bg-white/[0.10]" />
      <span>{label}</span>
    </div>
  );
}
