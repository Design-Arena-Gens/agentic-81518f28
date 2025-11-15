import Link from "next/link";
import { MobileShell } from "@/components/mobile-shell";
import { InfoCard } from "@/components/info-card";
import { ListCard } from "@/components/list-card";
import { Pill } from "@/components/pill";
import {
  doctors,
  labs,
  patientQuickActions,
  patientTopInsights,
} from "@/lib/data";

const careTasks = [
  {
    title: "Track fasting blood sugar",
    subtitle: "Upload glucometer reading before 9:00 AM",
    meta: "Due today",
  },
  {
    title: "Cardio follow-up",
    subtitle: "Virtual check-in with Dr. Aisha Rao",
    meta: "Tue, 6:30 PM",
  },
];

const upcoming = [
  {
    title: "Consultation · Dr. Sonali Kapoor",
    subtitle: "Dermatology | Video | Wed, 8 Dec · 7:00 PM",
    meta: "₹999 paid",
  },
  {
    title: "Lab test · Precision Diagnostics",
    subtitle: "Full Body Panel | Home sample | Thu, 9 Dec · 7:30 AM",
    meta: "Logistics assigned",
  },
];

export default function PatientDashboardPage() {
  return (
    <MobileShell
      title="Hi Avi, ready for your wellness sprint?"
      subtitle="Pulse insights from the last 7 days."
      backHref="/"
      actions={
        <Link
          href="/auth/profile-setup"
          className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white"
        >
          Update profile
        </Link>
      }
    >
      <section className="grid gap-3 sm:grid-cols-2">
        {patientTopInsights.map((insight) => (
          <InfoCard
            key={insight.title}
            title={insight.title}
            value={insight.value}
            description={insight.description}
            tone={insight.tone}
          />
        ))}
      </section>
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Quick actions
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {patientQuickActions.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="rounded-2xl bg-white/5 px-4 py-5 text-sm font-semibold text-white/80 ring-1 ring-white/10 transition hover:bg-white/10"
            >
              {action.label}
            </Link>
          ))}
        </div>
      </section>
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
            Upcoming commitments
          </h2>
          <Link href="/patient/search" className="text-xs text-emerald-200">
            Explore more
          </Link>
        </div>
        <div className="space-y-2">
          {upcoming.map((item) => (
            <ListCard key={item.title} title={item.title} subtitle={item.subtitle} meta={item.meta} />
          ))}
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Today&apos;s care plan
        </h2>
        <div className="space-y-2">
          {careTasks.map((task) => (
            <ListCard
              key={task.title}
              title={task.title}
              subtitle={task.subtitle}
              meta={task.meta}
            />
          ))}
        </div>
      </section>
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
            Continue with your care team
          </h2>
          <Link href="/patient/doctors" className="text-xs text-emerald-200">
            View all
          </Link>
        </div>
        <div className="space-y-3">
          {doctors.slice(0, 2).map((doctor) => (
            <ListCard
              key={doctor.id}
              title={`${doctor.name} · ${doctor.speciality}`}
              subtitle={`${doctor.experience} experience · Speaks ${doctor.languages.join(", ")}`}
              meta={`${doctor.rating}★`}
              href={`/patient/doctors/${doctor.id}`}
              badge={<Pill tone="emerald">Next {doctor.nextAvailableSlot}</Pill>}
            />
          ))}
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Preferred labs
        </h2>
        <div className="space-y-3">
          {labs.map((lab) => (
            <ListCard
              key={lab.id}
              title={lab.name}
              subtitle={`${lab.accreditation.join(" · ")} · ${lab.turnaround}`}
              meta={`${lab.rating}★`}
              href={`/patient/labs/${lab.id}`}
              badge={
                lab.homeCollection ? (
                  <Pill tone="sky">Home collection available</Pill>
                ) : undefined
              }
            />
          ))}
        </div>
      </section>
    </MobileShell>
  );
}
