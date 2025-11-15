import Link from "next/link";
import { MobileShell } from "@/components/mobile-shell";
import { InfoCard } from "@/components/info-card";
import { ListCard } from "@/components/list-card";
import { Pill } from "@/components/pill";
import { adminMetrics } from "@/lib/data";

const networkAlerts = [
  {
    title: "Compliance",
    subtitle: "Lab partner Rapid Labs uploaded renewed NABL certificate.",
    meta: "Actioned",
    tone: "emerald" as const,
  },
  {
    title: "Finance",
    subtitle: "PayU reconciliation mismatch of ₹12,430 for Dec 04 batch.",
    meta: "Investigate",
    tone: "amber" as const,
  },
];

const growthProjects = [
  "Launch remote ICU monitoring pilot in Bengaluru cluster.",
  "Extend AviCure Prime to corporate wellness segment.",
  "Deploy multilingual care navigators for Tier 2 cities.",
];

export default function AdminDashboardPage() {
  return (
    <MobileShell
      title="AviCure network intelligence"
      subtitle="Real-time visibility across patient journeys, clinicians, labs and hospitals."
      backHref="/"
      actions={
        <Link
          href="/admin/reports"
          className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-950"
        >
          Download MIS
        </Link>
      }
    >
      <section className="grid gap-3 sm:grid-cols-3">
        {adminMetrics.map((metric) => (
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
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Network pulse
        </h2>
        <div className="space-y-2">
          {networkAlerts.map((alert) => (
            <ListCard
              key={alert.title}
              title={alert.title}
              subtitle={alert.subtitle}
              meta={alert.meta}
              badge={<Pill tone={alert.tone}>{alert.title}</Pill>}
            />
          ))}
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Strategic priorities
        </h2>
        <ul className="space-y-2 text-sm text-white/70">
          {growthProjects.map((project) => (
            <li key={project} className="rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
              {project}
            </li>
          ))}
        </ul>
      </section>
      <section className="space-y-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Live ops feed
        </h2>
        <div className="space-y-2 text-xs text-white/70">
          <p>• Patient churn down 2.3% after introducing Prime loyalty.</p>
          <p>• Doctor onboarding SLA improved to 36 hrs this week.</p>
          <p>• Radiology partner onboarding pipeline: 7 labs in diligence.</p>
        </div>
      </section>
    </MobileShell>
  );
}
