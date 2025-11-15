import Link from "next/link";
import { MobileShell } from "@/components/mobile-shell";
import { InfoCard } from "@/components/info-card";
import { ListCard } from "@/components/list-card";
import { Pill } from "@/components/pill";
import { hospitals } from "@/lib/data";

const census = [
  { unit: "ICU", occupancy: "85%", alerts: "2 ventilators available" },
  { unit: "Cardiac ward", occupancy: "72%", alerts: "3 discharges pending" },
  { unit: "Day care", occupancy: "41%", alerts: "Chemo block ready" },
];

const referrals = [
  {
    title: "Avi Sharma · Hypertension",
    subtitle: "Referred by Dr. Aisha Rao · Tele triage completed",
    meta: "Admission ETA 30m",
  },
  {
    title: "Sana Malik · Cardiac evaluation",
    subtitle: "Referred by AviCure Prime Ops",
    meta: "Insurance pre-auth in progress",
  },
];

export default function HospitalDashboardPage() {
  const facility = hospitals[0];

  return (
    <MobileShell
      title={`${facility.name}`}
      subtitle={facility.address}
      backHref="/"
      actions={
        <Link
          href="/hospital/operations"
          className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-950"
        >
          Operations center
        </Link>
      }
      accent={
        <div className="flex flex-wrap items-center gap-2 text-xs text-white/70">
          <Pill tone="emerald">Beds {facility.beds}</Pill>
          <Pill tone="sky">Occupancy {facility.occupancy}%</Pill>
          {facility.criticalAlerts.map((alert) => (
            <Pill key={alert} tone="rose">
              {alert}
            </Pill>
          ))}
        </div>
      }
    >
      <section className="grid gap-3 sm:grid-cols-3">
        <InfoCard
          title="Emergency wait"
          value="12m"
          description="Median triage time"
          tone="emerald"
        />
        <InfoCard
          title="OT utilisation"
          value="76%"
          description="4/6 theatres in use"
          tone="sky"
        />
        <InfoCard
          title="Discharge summary"
          value="18 pending"
          description="Auto-sync to AviCure"
          tone="amber"
        />
      </section>
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Bed census
        </h2>
        <div className="space-y-2">
          {census.map((item) => (
            <ListCard
              key={item.unit}
              title={item.unit}
              subtitle={item.alerts}
              meta={item.occupancy}
              badge={<Pill tone="emerald">Live</Pill>}
            />
          ))}
        </div>
      </section>
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
            Incoming referrals
          </h2>
          <Link href="/hospital/referrals" className="text-xs text-emerald-200">
            View queue
          </Link>
        </div>
        <div className="space-y-2">
          {referrals.map((referral) => (
            <ListCard
              key={referral.title}
              title={referral.title}
              subtitle={referral.subtitle}
              meta={referral.meta}
              badge={<Pill tone="sky">Digital triage</Pill>}
            />
          ))}
        </div>
      </section>
    </MobileShell>
  );
}
