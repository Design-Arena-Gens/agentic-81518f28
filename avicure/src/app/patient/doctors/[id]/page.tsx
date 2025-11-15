import Link from "next/link";
import { notFound } from "next/navigation";
import { InfoCard } from "@/components/info-card";
import { MobileShell } from "@/components/mobile-shell";
import { Pill } from "@/components/pill";
import { doctors } from "@/lib/data";

type DoctorProfilePageProps = {
  params: { id: string };
};

export default function DoctorProfilePage({ params }: DoctorProfilePageProps) {
  const doctor = doctors.find((entry) => entry.id === params.id);

  if (!doctor) {
    notFound();
  }

  return (
    <MobileShell
      title={doctor.name}
      subtitle={`${doctor.speciality} · ${doctor.experience}`}
      backHref="/patient/doctors"
      actions={
        <Link
          href={`/patient/doctors/${doctor.id}/book`}
          className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-950"
        >
          Book now
        </Link>
      }
      accent={
        <div className="flex flex-wrap items-center gap-2 text-xs text-white/70">
          {doctor.affiliations.map((affiliation) => (
            <Pill key={affiliation} tone="sky">
              {affiliation}
            </Pill>
          ))}
        </div>
      }
    >
      <section className="grid gap-3 sm:grid-cols-2">
        <InfoCard
          title="Consultation fee"
          value={`₹${doctor.consultationFee}`}
          description="Video & in-clinic slots available"
          tone="emerald"
        />
        <InfoCard
          title="Patient experience"
          value={`${doctor.rating}★`}
          description={`${doctor.reviews} verified reviews`}
          tone="sky"
        />
      </section>
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          About
        </h2>
        <p className="text-sm text-white/70">{doctor.bio}</p>
        <div className="flex flex-wrap gap-2 text-xs text-white/60">
          {doctor.languages.map((language) => (
            <span key={language} className="rounded-full bg-white/10 px-3 py-1">
              {language}
            </span>
          ))}
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Popular programs
        </h2>
        <div className="space-y-2">
          {[
            "Cardiac risk reversal protocol",
            "Remote blood pressure titration",
            "AI-assisted ECG review within 15 mins",
          ].map((program) => (
            <div
              key={program}
              className="rounded-2xl bg-white/5 px-4 py-3 text-sm text-white/75 ring-1 ring-white/10"
            >
              {program}
            </div>
          ))}
        </div>
      </section>
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
            Next availability
          </h2>
          <Link href={`/patient/doctors/${doctor.id}/book`} className="text-xs text-emerald-200">
            View all slots
          </Link>
        </div>
        <div className="flex flex-wrap gap-2">
          {["Today · 5:30 PM", "Today · 7:00 PM", "Tomorrow · 11:00 AM", "Tomorrow · 4:00 PM"].map(
            (slot) => (
              <span key={slot} className="rounded-full bg-white/10 px-3 py-1 text-xs text-white">
                {slot}
              </span>
            ),
          )}
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Membership perks
        </h2>
        <ul className="space-y-2 text-sm text-white/70">
          <li>• Free follow-up within 7 days</li>
          <li>• Care team chat support with 15 min SLA</li>
          <li>• Medication synchronisation delivered to your doorstep</li>
        </ul>
      </section>
    </MobileShell>
  );
}
