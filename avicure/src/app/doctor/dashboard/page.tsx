import Link from "next/link";
import { MobileShell } from "@/components/mobile-shell";
import { InfoCard } from "@/components/info-card";
import { ListCard } from "@/components/list-card";
import { Pill } from "@/components/pill";

const clinicMetrics = [
  {
    title: "Today&apos;s visits",
    value: "14",
    description: "8 video · 6 in-clinic",
    tone: "emerald" as const,
  },
  {
    title: "Avg consult time",
    value: "17m",
    description: "AI scribes active",
    tone: "sky" as const,
  },
  {
    title: "Care loops",
    value: "32",
    description: "Patients enrolled in journeys",
    tone: "amber" as const,
  },
];

const upcomingCases = [
  {
    title: "Avi Sharma · Hypertension review",
    subtitle: "9:30 AM · Video consult",
    meta: "Vitals synced",
    badge: "Prime",
  },
  {
    title: "Neha Patel · Lipid optimisation",
    subtitle: "10:00 AM · In-clinic",
    meta: "Labs pending",
    badge: "Care+" ,
  },
];

const tasks = [
  "Sign e-prescription for Priya R (auto generated draft)",
  "Review lab variance alert from Precision Diagnostics",
  "Record personalized video tip for obesity cohort",
];

export default function DoctorDashboardPage() {
  return (
    <MobileShell
      title="Dr. Aisha Rao"
      subtitle="Cardiology · AviCure Heart Center"
      backHref="/"
      actions={
        <Link
          href="/doctor/appointments"
          className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-950"
        >
          Manage day
        </Link>
      }
      accent={
        <div className="rounded-2xl bg-white/5 px-4 py-3 text-xs text-white/70 ring-1 ring-white/10">
          Clinic assistants already checked in · 98% patient NPS past 30 days · Billing synced
          with hospital EMR.
        </div>
      }
    >
      <section className="grid gap-3 sm:grid-cols-3">
        {clinicMetrics.map((metric) => (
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
            Upcoming consults
          </h2>
          <Link href="/doctor/appointments" className="text-xs text-emerald-200">
            Full calendar
          </Link>
        </div>
        <div className="space-y-2">
          {upcomingCases.map((visit) => (
            <ListCard
              key={visit.title}
              title={visit.title}
              subtitle={visit.subtitle}
              meta={visit.meta}
              badge={<Pill tone="emerald">{visit.badge}</Pill>}
              href="/doctor/patients/avi-sharma"
            />
          ))}
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Action queue
        </h2>
        <div className="space-y-2 text-sm text-white/75">
          {tasks.map((task) => (
            <div key={task} className="rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
              {task}
            </div>
          ))}
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Care team chat
        </h2>
        <div className="space-y-2 text-sm text-white/70">
          <div className="rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
            <p className="font-semibold text-white">Navigator · Mansi</p>
            <p className="text-xs text-white/60">
              “Shared daily vitals summary for Avi Sharma. Suggest overriding beta blocker dose?”
            </p>
          </div>
          <button className="w-full rounded-xl bg-emerald-500 px-3 py-2 text-sm font-semibold text-slate-950">
            Launch inbox
          </button>
        </div>
      </section>
    </MobileShell>
  );
}
