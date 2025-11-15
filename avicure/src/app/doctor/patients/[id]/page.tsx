import Link from "next/link";
import { notFound } from "next/navigation";
import { InfoCard } from "@/components/info-card";
import { MobileShell } from "@/components/mobile-shell";

const patients = [
  {
    id: "avi-sharma",
    name: "Avi Sharma",
    age: 34,
    conditions: ["Hypertension", "Pre-diabetes"],
    medications: ["Telmisartan 40mg", "Metformin XR 500mg"],
    latestVitals: { bp: "122/78", hrv: "68 ms", weight: "72.4 kg" },
  },
];

type PatientDetailPageProps = {
  params: { id: string };
};

export default function PatientDetailPage({ params }: PatientDetailPageProps) {
  const patient = patients.find((entry) => entry.id === params.id);

  if (!patient) {
    notFound();
  }

  return (
    <MobileShell
      title={patient.name}
      subtitle={`${patient.age} yrs · ${patient.conditions.join(", ")}`}
      backHref="/doctor/dashboard"
      actions={
        <Link
          href="/doctor/consult-note"
          className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-950"
        >
          Start consult
        </Link>
      }
    >
      <section className="grid gap-3 sm:grid-cols-3">
        <InfoCard title="Blood pressure" value={patient.latestVitals.bp} tone="emerald" />
        <InfoCard title="HRV" value={patient.latestVitals.hrv} tone="sky" />
        <InfoCard title="Weight" value={patient.latestVitals.weight} tone="amber" />
      </section>
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Current medications
        </h2>
        <ul className="space-y-2 text-sm text-white/75">
          {patient.medications.map((medication) => (
            <li key={medication} className="rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
              {medication}
            </li>
          ))}
        </ul>
      </section>
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Care timeline
        </h2>
        <div className="space-y-2 text-xs text-white/70">
          <div className="rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
            <p className="font-semibold text-white">Dec 04 · Lab anomaly</p>
            <p>LDL improved to 94 mg/dL · flagged to reduce statin dosage</p>
          </div>
          <div className="rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
            <p className="font-semibold text-white">Nov 29 · Care navigator</p>
            <p>Guided patient on home BP cuffs & lifestyle plan</p>
          </div>
        </div>
      </section>
    </MobileShell>
  );
}
