import { MobileShell } from "@/components/mobile-shell";

const reports = [
  {
    name: "Daily revenue snapshot",
    description: "Cross-role revenue with PayU reconciliation and outstanding payouts.",
    size: "1.2 MB",
  },
  {
    name: "Quality & Compliance pack",
    description: "Lab TAT, accreditation expiries, incident logs, partner scorecards.",
    size: "2.4 MB",
  },
  {
    name: "Engagement telemetry",
    description: "Patient NPS, doctor retention, care plan outcomes by cohort.",
    size: "3.1 MB",
  },
];

export default function AdminReportsPage() {
  return (
    <MobileShell
      title="Reports & Exports"
      subtitle="Download MIS-ready datasets with one tap."
      backHref="/admin/dashboard"
    >
      <div className="space-y-3">
        {reports.map((report) => (
          <div key={report.name} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
            <div className="flex items-center justify-between text-sm text-white">
              <span className="font-semibold">{report.name}</span>
              <span className="text-xs text-white/60">{report.size}</span>
            </div>
            <p className="mt-1 text-xs text-white/60">{report.description}</p>
            <button className="mt-3 w-full rounded-xl bg-emerald-500 px-3 py-2 text-sm font-semibold text-slate-950">
              Download CSV
            </button>
          </div>
        ))}
      </div>
    </MobileShell>
  );
}
