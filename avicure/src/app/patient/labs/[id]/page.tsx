import Link from "next/link";
import { notFound } from "next/navigation";
import { InfoCard } from "@/components/info-card";
import { MobileShell } from "@/components/mobile-shell";
import { Pill } from "@/components/pill";
import { labs } from "@/lib/data";

type LabProfilePageProps = {
  params: { id: string };
};

export default function LabProfilePage({ params }: LabProfilePageProps) {
  const lab = labs.find((entry) => entry.id === params.id);

  if (!lab) {
    notFound();
  }

  return (
    <MobileShell
      title={lab.name}
      subtitle={lab.address}
      backHref="/patient/labs"
      actions={
        <Link
          href={`/patient/labs/${lab.id}/book`}
          className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-950"
        >
          Book test
        </Link>
      }
      accent={
        <div className="flex flex-wrap items-center gap-2">
          {lab.accreditation.map((badge) => (
            <Pill key={badge} tone="emerald">
              {badge} certified
            </Pill>
          ))}
          {lab.homeCollection ? <Pill tone="sky">Home collection</Pill> : null}
        </div>
      }
    >
      <section className="grid gap-3 sm:grid-cols-2">
        <InfoCard title="Average rating" value={`${lab.rating}★`} tone="emerald" />
        <InfoCard title="Turnaround" value={lab.turnaround} tone="sky" />
      </section>
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Popular diagnostics
        </h2>
        <div className="space-y-2">
          {lab.testsOffered.map((test) => (
            <div
              key={test}
              className="rounded-2xl bg-white/5 px-4 py-3 text-sm text-white/75 ring-1 ring-white/10"
            >
              {test}
            </div>
          ))}
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Logistics
        </h2>
        <div className="rounded-2xl bg-white/5 px-4 py-3 text-sm text-white/70 ring-1 ring-white/10">
          <ul className="space-y-2">
            <li>• Smart routing ensures 30-minute home pickup windows.</li>
            <li>• Samples tracked with QR-coded chain of custody.</li>
            <li>• Reports accessible via AviCure records instantly.</li>
          </ul>
        </div>
      </section>
    </MobileShell>
  );
}
