import { MobileShell } from "@/components/mobile-shell";

const shifts = [
  { role: "Nursing", coverage: "92%", notes: "2 float nurses covering ICU" },
  { role: "Pharmacy", coverage: "100%", notes: "Night shift staffed" },
  { role: "Housekeeping", coverage: "88%", notes: "Extra support assigned to ward B" },
];

const escalations = [
  "Insurance pre-authorization pending for patient #AV-119.",
  "CT scanner maintenance scheduled at 6 PM.",
  "Oxygen supply audit checklist due tonight.",
];

export default function HospitalOperationsPage() {
  return (
    <MobileShell
      title="Operations center"
      subtitle="Workforce, escalations, OT matrix in one place."
      backHref="/hospital/dashboard"
    >
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Shift coverage
        </h2>
        <div className="space-y-2">
          {shifts.map((shift) => (
            <div key={shift.role} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
              <div className="flex items-center justify-between text-sm text-white">
                <span className="font-semibold">{shift.role}</span>
                <span className="text-xs text-emerald-200">{shift.coverage}</span>
              </div>
              <p className="mt-1 text-xs text-white/60">{shift.notes}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Escalation board
        </h2>
        <div className="space-y-2 text-sm text-white/70">
          {escalations.map((item) => (
            <div key={item} className="rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
              {item}
            </div>
          ))}
        </div>
      </section>
      <section className="space-y-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Task handover
        </h2>
        <textarea
          rows={4}
          placeholder="Document shift notes, OT delays, pending discharges..."
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none"
        />
        <button className="w-full rounded-xl bg-emerald-500 px-3 py-3 text-sm font-semibold text-slate-950">
          Publish handover
        </button>
      </section>
    </MobileShell>
  );
}
