import { ReactNode } from "react";

type PillProps = {
  tone?: "emerald" | "sky" | "amber" | "rose" | "slate";
  children: ReactNode;
};

const tones: Record<NonNullable<PillProps["tone"]>, string> = {
  emerald: "bg-emerald-500/15 text-emerald-200",
  sky: "bg-sky-500/15 text-sky-200",
  amber: "bg-amber-500/15 text-amber-200",
  rose: "bg-rose-500/15 text-rose-200",
  slate: "bg-white/10 text-white/70",
};

export function Pill({ tone = "slate", children }: PillProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
