import { ReactNode } from "react";

type InfoCardProps = {
  title: string;
  value: string;
  description?: string;
  icon?: ReactNode;
  footer?: ReactNode;
  tone?: "emerald" | "sky" | "amber" | "rose" | "slate";
};

const toneStyles: Record<NonNullable<InfoCardProps["tone"]>, string> = {
  emerald:
    "bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 text-emerald-100 ring-emerald-400/20",
  sky: "bg-gradient-to-br from-sky-500/20 to-sky-500/5 text-sky-100 ring-sky-400/20",
  amber:
    "bg-gradient-to-br from-amber-500/20 to-amber-500/5 text-amber-100 ring-amber-400/20",
  rose: "bg-gradient-to-br from-rose-500/20 to-rose-500/5 text-rose-100 ring-rose-400/20",
  slate:
    "bg-gradient-to-br from-slate-500/20 to-slate-500/5 text-slate-100 ring-slate-400/20",
};

export function InfoCard({
  title,
  value,
  description,
  icon,
  footer,
  tone = "slate",
}: InfoCardProps) {
  return (
    <article
      className={`flex flex-col gap-3 rounded-3xl p-5 shadow-lg ring-1 ${toneStyles[tone]}`}
    >
      <div className="flex items-center justify-between">
        <div className="text-sm font-medium uppercase tracking-wide text-white/70">
          {title}
        </div>
        {icon}
      </div>
      <p className="text-2xl font-semibold text-white sm:text-3xl">{value}</p>
      {description ? (
        <p className="text-sm leading-5 text-white/70">{description}</p>
      ) : null}
      {footer}
    </article>
  );
}
