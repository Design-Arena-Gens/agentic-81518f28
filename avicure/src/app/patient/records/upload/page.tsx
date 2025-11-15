import { MobileShell } from "@/components/mobile-shell";

export default function UploadRecordsPage() {
  return (
    <MobileShell
      title="Add a new record"
      subtitle="Drag & drop your files or capture using mobile camera."
      backHref="/patient/records"
    >
      <form className="space-y-4">
        <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
          <label className="space-y-1 text-xs font-medium text-white/80">
            Record title
            <input
              type="text"
              placeholder="e.g., Echo report"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none"
            />
          </label>
        </div>
        <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
          <label className="space-y-1 text-xs font-medium text-white/80">
            Category
            <select className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none">
              <option>Diagnostics</option>
              <option>Prescription</option>
              <option>Vitals</option>
              <option>Discharge summary</option>
            </select>
          </label>
        </div>
        <label className="flex min-h-[160px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/20 bg-white/5 text-center text-sm text-white/70">
          Tap to upload or drop files
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/60">
            JPG · PNG · PDF up to 50 MB
          </span>
          <input type="file" className="hidden" multiple />
        </label>
        <button className="w-full rounded-xl bg-emerald-500 px-3 py-3 text-sm font-semibold text-slate-950">
          Store securely
        </button>
      </form>
    </MobileShell>
  );
}
