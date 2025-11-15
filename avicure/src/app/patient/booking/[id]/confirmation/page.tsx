import Link from "next/link";
import { notFound } from "next/navigation";
import { MobileShell } from "@/components/mobile-shell";
import { doctors } from "@/lib/data";

type ConfirmationPageProps = {
  params: { id: string };
};

export default function ConfirmationPage({ params }: ConfirmationPageProps) {
  const doctor = doctors.find((entry) => entry.id === params.id);

  if (!doctor) {
    notFound();
  }

  return (
    <MobileShell
      title="Visit confirmed"
      subtitle="All set! We have locked your slot."
      backHref="/patient/dashboard"
      actions={
        <Link
          href="/patient/dashboard"
          className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-950"
        >
          Go to dashboard
        </Link>
      }
      accent={
        <div className="rounded-2xl bg-gradient-to-r from-emerald-500/30 to-sky-500/30 p-4 text-sm text-white/80 ring-1 ring-emerald-400/20">
          Your calendar invite, payment receipt and pre-visit checklist have been emailed to
          you. Join the virtual waiting room 5 minutes before the slot.
        </div>
      }
    >
      <section className="space-y-3 rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-white">{doctor.name}</h2>
            <p className="text-sm text-white/70">{doctor.speciality}</p>
          </div>
          <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-100">
            Confirmed
          </span>
        </div>
        <div className="text-sm text-white/70">
          Slot: Tue, 09 Dec · 9:30 AM · Video consult <br />
          Meeting link:{" "}
          <a href="#" className="text-emerald-200 underline decoration-dotted">
            join.avicure.com/aisha
          </a>
        </div>
        <div className="space-y-2 text-xs text-white/60">
          <p>Checklist:</p>
          <ul className="space-y-1">
            <li>• Share today&apos;s vitals before 8:00 AM.</li>
            <li>• Keep latest lipid profile handy.</li>
            <li>• Join from a quiet space with good bandwidth.</li>
          </ul>
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Continue your care
        </h2>
        <div className="grid gap-3">
          <Link
            href="/patient/wellness"
            className="rounded-2xl bg-white/5 px-4 py-3 text-sm text-white/80 ring-1 ring-white/10 hover:bg-white/10"
          >
            Update vitals & lifestyle metrics
          </Link>
          <Link
            href="/patient/records"
            className="rounded-2xl bg-white/5 px-4 py-3 text-sm text-white/80 ring-1 ring-white/10 hover:bg-white/10"
          >
            Upload supporting records
          </Link>
          <Link
            href={`/patient/doctors/${doctor.id}`}
            className="rounded-2xl bg-white/5 px-4 py-3 text-sm text-white/80 ring-1 ring-white/10 hover:bg-white/10"
          >
            Chat with care navigator
          </Link>
        </div>
      </section>
    </MobileShell>
  );
}
