import Link from "next/link";
import { MobileShell } from "@/components/mobile-shell";
import { InfoCard } from "@/components/info-card";

const metrics = [
  {
    title: "Steps",
    value: "12,430",
    description: "Goal streak 5 days",
    tone: "emerald" as const,
  },
  {
    title: "Sleep",
    value: "7h 20m",
    description: "Deep sleep up by 42m",
    tone: "sky" as const,
  },
  {
    title: "HRV",
    value: "68 ms",
    description: "↑ 4.1% vs last week",
    tone: "amber" as const,
  },
];

export default function WellnessPage() {
  return (
    <MobileShell
      title="Lifestyle & vitals"
      subtitle="Sync from wearables or log manually to keep your care team updated."
      backHref="/patient/dashboard"
      actions={
        <Link
          href="/patient/dashboard"
          className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white"
        >
          Close
        </Link>
      }
    >
      <section className="grid gap-3 sm:grid-cols-2">
        {metrics.map((metric) => (
          <InfoCard
            key={metric.title}
            title={metric.title}
            value={metric.value}
            description={metric.description}
            tone={metric.tone}
          />
        ))}
      </section>
      <section className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Manual log
        </h2>
        <form className="mt-3 space-y-3 text-xs text-white/80">
          <label className="space-y-1">
            Blood pressure
            <input
              type="text"
              placeholder="120/80"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none"
            />
          </label>
          <label className="space-y-1">
            Fasting glucose
            <input
              type="number"
              placeholder="95 mg/dL"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none"
            />
          </label>
          <button className="w-full rounded-xl bg-emerald-500 px-3 py-2 text-sm font-semibold text-slate-950">
            Save vitals
          </button>
        </form>
      </section>
    </MobileShell>
  );
}
