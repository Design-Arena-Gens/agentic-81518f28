import Link from "next/link";
import { notFound } from "next/navigation";
import { InfoCard } from "@/components/info-card";
import { MobileShell } from "@/components/mobile-shell";
import { doctors } from "@/lib/data";

type PaymentPageProps = {
  params: { id: string };
};

export default function PaymentPage({ params }: PaymentPageProps) {
  const doctor = doctors.find((entry) => entry.id === params.id);

  if (!doctor) {
    notFound();
  }

  return (
    <MobileShell
      title="Secure PayU checkout"
      subtitle={`Booking with ${doctor.name}`}
      backHref={`/patient/doctors/${doctor.id}/book`}
      actions={
        <Link
          href={`/patient/booking/${doctor.id}/confirmation`}
          className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-950"
        >
          Pay now
        </Link>
      }
      accent={
        <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3 text-xs text-white/70 ring-1 ring-white/10">
          <span>UPI · Cards · Net-banking</span>
          <span className="font-semibold text-emerald-200">₹{doctor.consultationFee}</span>
        </div>
      }
    >
      <section className="grid gap-3 sm:grid-cols-2">
        <InfoCard
          title="Consultation fee"
          value={`₹${doctor.consultationFee}`}
          description="Includes 7-day follow-up window"
          tone="emerald"
        />
        <InfoCard title="PayU order ID" value="#PU-490113" description="OTP will be required" tone="sky" />
      </section>
      <section className="space-y-4 rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Payment methods
        </h2>
        <div className="grid gap-2 text-sm text-white/70">
          <label className="flex items-center justify-between rounded-2xl bg-white/8 px-4 py-3">
            <span className="flex items-center gap-3">
              <input type="radio" name="payment" className="h-4 w-4" defaultChecked />
              UPI · avi@upi
            </span>
            <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs text-emerald-100">
              Recommended
            </span>
          </label>
          <label className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
            <span className="flex items-center gap-3">
              <input type="radio" name="payment" className="h-4 w-4" />
              Visa ending 5523
            </span>
            <span className="text-xs text-white/60">Auto-save enabled</span>
          </label>
          <label className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
            <span className="flex items-center gap-3">
              <input type="radio" name="payment" className="h-4 w-4" />
              Net-banking · HDFC Bank
            </span>
            <span className="text-xs text-white/60">Instant confirmation</span>
          </label>
        </div>
        <div className="rounded-2xl bg-white/5 px-4 py-3 text-xs text-white/70">
          By proceeding you agree to AviCure&apos;s cancellation policy — full refund if cancelled
          before 2 hours of the slot.
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Invoice summary
        </h2>
        <div className="space-y-2 text-sm text-white/70">
          <div className="flex items-center justify-between">
            <span>Consultation fee</span>
            <span>₹{doctor.consultationFee}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Platform safety fee</span>
            <span>₹49</span>
          </div>
          <div className="flex items-center justify-between text-emerald-200">
            <span>Avi Prime credit applied</span>
            <span>-₹100</span>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-white">
            <span>Total payable</span>
            <span>₹{doctor.consultationFee - 100 + 49}</span>
          </div>
        </div>
      </section>
    </MobileShell>
  );
}
