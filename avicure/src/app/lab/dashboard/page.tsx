import Link from "next/link";
import { MobileShell } from "@/components/mobile-shell";
import { InfoCard } from "@/components/info-card";
import { ListCard } from "@/components/list-card";
import { Pill } from "@/components/pill";

const metrics = [
  {
    title: "Samples today",
    value: "86",
    description: "12 home pickups in transit",
    tone: "emerald" as const,
  },
  {
    title: "Average TAT",
    value: "11h 20m",
    description: "Goal under 12h",
    tone: "sky" as const,
  },
  {
    title: "QC status",
    value: "98.6%",
    description: "Zero flags this week",
    tone: "amber" as const,
  },
];

const routes = [
  {
    title: "Route 04 · West Cluster",
    subtitle: "Phlebotomist: Kiran · 9 samples pending drop",
    meta: "ETA 45m",
  },
  {
    title: "Route 07 · Midtown Express",
    subtitle: "Phlebotomist: Riya · Completed pickups",
    meta: "Drop-off complete",
  },
];

const alerts = [
  "Temperature excursion alert resolved for sample #PDX-8844.",
  "Genomics sequencer maintenance scheduled at 4:00 PM.",
  "Two STAT cardiac panels awaiting validation.",
];

export default function LabDashboardPage() {
  return (
    <MobileShell
      title="Precision Diagnostics Command"
      subtitle="Live sample visibility · Logistics orchestration · Accreditation ready"
      backHref="/"
      actions={
        <Link
          href="/lab/logistics"
          className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-950"
        >
          Live map
        </Link>
      }
    >
      <section className="grid gap-3 sm:grid-cols-3">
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
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
            Home collection routes
          </h2>
          <Link href="/lab/logistics" className="text-xs text-emerald-200">
            Reassign
          </Link>
        </div>
        <div className="space-y-2">
          {routes.map((route) => (
            <ListCard
              key={route.title}
              title={route.title}
              subtitle={route.subtitle}
              meta={route.meta}
              badge={<Pill tone="sky">Live</Pill>}
            />
          ))}
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Quality & compliance
        </h2>
        <div className="space-y-2 text-sm text-white/70">
          {alerts.map((alert) => (
            <div key={alert} className="rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
              {alert}
            </div>
          ))}
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Pending validations
        </h2>
        <div className="space-y-2">
          {["Lipid profile · Avi Sharma", "Thyroid panel · Kavya Rao"].map((item) => (
            <ListCard
              key={item}
              title={item}
              subtitle="Results auto-compiled · Awaiting microbiologist sign-off"
              meta="Review"
              badge={<Pill tone="amber">SLA 30m</Pill>}
            />
          ))}
        </div>
      </section>
    </MobileShell>
  );
}
