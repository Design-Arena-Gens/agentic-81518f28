import { MobileShell } from "@/components/mobile-shell";

export default function ConsultNoteComposerPage() {
  return (
    <MobileShell
      title="Consult note composer"
      subtitle="AI-generated scribe plus your edits. Auto-shares with patient after approval."
      backHref="/doctor/dashboard"
    >
      <form className="space-y-4">
        <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
          <label className="space-y-1 text-xs font-medium text-white/80">
            Chief complaints
            <textarea
              rows={3}
              defaultValue="Patient reports improved energy levels, occasional morning headaches."
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none"
            />
          </label>
        </div>
        <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
          <label className="space-y-1 text-xs font-medium text-white/80">
            Assessment
            <textarea
              rows={3}
              defaultValue="Hypertension stable. Consider tapering beta-blocker if morning vitals maintain <120/80 for next 14 days."
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none"
            />
          </label>
        </div>
        <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
          <label className="space-y-1 text-xs font-medium text-white/80">
            Plan
            <textarea
              rows={4}
              defaultValue="• Continue Telmisartan 40mg once daily. • Schedule fasting lipid profile in 4 weeks. • Daily 20 min brisk walk."
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none"
            />
          </label>
        </div>
        <button className="w-full rounded-xl bg-emerald-500 px-3 py-3 text-sm font-semibold text-slate-950">
          Approve & share
        </button>
      </form>
    </MobileShell>
  );
}
