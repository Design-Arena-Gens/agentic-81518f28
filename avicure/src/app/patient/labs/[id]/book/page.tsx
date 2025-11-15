import Link from "next/link";
import { notFound } from "next/navigation";
import { MobileShell } from "@/components/mobile-shell";
import { labs } from "@/lib/data";

type LabBookingPageProps = {
  params: { id: string };
};

export default function LabBookingPage({ params }: LabBookingPageProps) {
  const lab = labs.find((entry) => entry.id === params.id);

  if (!lab) {
    notFound();
  }

  return (
    <MobileShell
      title="Schedule diagnostics"
      subtitle={lab.name}
      backHref={`/patient/labs/${lab.id}`}
      actions={
        <Link
          href={`/patient/labs/${lab.id}/confirmation`}
          className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-950"
        >
          Confirm pickup
        </Link>
      }
    >
      <section className="space-y-4">
        <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
          <label className="space-y-1 text-xs font-medium text-white/80">
            Select test panel
            <select className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none">
              {lab.testsOffered.map((test) => (
                <option key={test} value={test}>
                  {test}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
          <label className="space-y-1 text-xs font-medium text-white/80">
            Preferred date
            <input
              type="date"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none"
            />
          </label>
        </div>
        <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
          <label className="space-y-1 text-xs font-medium text-white/80">
            Time window
            <select className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none">
              <option>6:00 AM - 8:00 AM</option>
              <option>8:00 AM - 10:00 AM</option>
              <option>12:00 PM - 2:00 PM</option>
              <option>6:00 PM - 8:00 PM</option>
            </select>
          </label>
        </div>
        <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
          <label className="space-y-1 text-xs font-medium text-white/80">
            Pickup address
            <textarea
              rows={3}
              placeholder="AviCure Residences, Gachibowli, Hyderabad"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none"
            />
          </label>
        </div>
      </section>
    </MobileShell>
  );
}
