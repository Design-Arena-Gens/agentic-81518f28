import Link from "next/link";
import { MobileShell } from "@/components/mobile-shell";

const documents = [
  { title: "Cardiac MRI", date: "04 Dec 2024", status: "Shared with Dr. Rao" },
  { title: "Lipid profile", date: "01 Dec 2024", status: "Reviewed · Green" },
  { title: "Sleep tracker CSV", date: "29 Nov 2024", status: "Synced automatically" },
];

export default function RecordsVaultPage() {
  return (
    <MobileShell
      title="Health records vault"
      subtitle="All your reports, prescriptions and wearables data in one HIPAA compliant space."
      backHref="/patient/dashboard"
      actions={
        <Link
          href="/patient/records/upload"
          className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-950"
        >
          Upload
        </Link>
      }
    >
      <div className="space-y-3">
        {documents.map((doc) => (
          <div key={doc.title} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
            <div className="flex items-center justify-between text-sm text-white">
              <span className="font-semibold">{doc.title}</span>
              <span className="text-xs text-white/60">{doc.date}</span>
            </div>
            <p className="mt-1 text-xs text-emerald-200">{doc.status}</p>
          </div>
        ))}
      </div>
    </MobileShell>
  );
}
