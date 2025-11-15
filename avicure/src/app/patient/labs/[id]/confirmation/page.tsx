import Link from "next/link";
import { notFound } from "next/navigation";
import { MobileShell } from "@/components/mobile-shell";
import { labs } from "@/lib/data";

type LabConfirmationPageProps = {
  params: { id: string };
};

export default function LabConfirmationPage({ params }: LabConfirmationPageProps) {
  const lab = labs.find((entry) => entry.id === params.id);

  if (!lab) {
    notFound();
  }

  return (
    <MobileShell
      title="Pickup confirmed"
      subtitle={lab.name}
      backHref="/patient/dashboard"
      actions={
        <Link
          href="/patient/dashboard"
          className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-950"
        >
          Track status
        </Link>
      }
      accent={
        <div className="rounded-2xl bg-white/5 px-4 py-3 text-sm text-white/70 ring-1 ring-white/10">
          Phlebotomist assigned:{" "}
          <span className="font-semibold text-white">Kiran (OTP 4092)</span>. You will receive a
          live tracking link 30 minutes before the slot.
        </div>
      }
    >
      <section className="space-y-3">
        <div className="rounded-2xl bg-white/5 p-4 text-sm text-white/75 ring-1 ring-white/10">
          Slot: Thu, 09 Dec · 7:30 AM - 8:00 AM · Home collection.
        </div>
        <div className="rounded-2xl bg-white/5 p-4 text-sm text-white/75 ring-1 ring-white/10">
          Preparation checklist:
          <ul className="mt-2 space-y-1 text-xs text-white/60">
            <li>• Fasting for 10 hours required.</li>
            <li>• Keep government ID ready for verification.</li>
            <li>• Inform care team if you have fever or infections.</li>
          </ul>
        </div>
      </section>
    </MobileShell>
  );
}
