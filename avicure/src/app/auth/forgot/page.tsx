import Link from "next/link";
import { MobileShell } from "@/components/mobile-shell";

export default function ForgotPasswordPage() {
  return (
    <MobileShell
      title="Reset your AviCure password"
      subtitle="Choose how you want to reset access to your account."
      backHref="/auth/login"
      accent={
        <div className="space-y-2 rounded-2xl bg-white/5 p-4 text-xs text-white/70 ring-1 ring-white/10">
          <p>
            AviCure accounts are protected with device intelligence, so we ask for at
            least two verifications before issuing a reset link.
          </p>
        </div>
      }
    >
      <section className="space-y-4">
        <form className="space-y-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
          <label className="space-y-1 text-xs font-medium text-white/80">
            Registered email
            <input
              type="email"
              placeholder="name@avicure.health"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-emerald-400/40 focus:ring-2 focus:ring-emerald-400/60"
            />
          </label>
          <label className="space-y-1 text-xs font-medium text-white/80">
            Phone number
            <div className="flex items-center gap-2">
              <span className="rounded-xl bg-white/5 px-3 py-2 text-sm text-white/80">
                +91
              </span>
              <input
                type="tel"
                placeholder="98765 43210"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-emerald-400/40 focus:ring-2 focus:ring-emerald-400/60"
              />
            </div>
          </label>
          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-500 px-3 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Send recovery link
          </button>
        </form>
        <div className="space-y-2 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-white/70">
            Prefer support assistance?
          </h2>
          <p className="text-sm text-white/70">
            Reach the 24x7 CareDesk on{" "}
            <a
              href="tel:+918008008000"
              className="text-emerald-200 underline decoration-dotted"
            >
              +91 800 800 8000
            </a>{" "}
            or raise a secure ticket from the Admin console.
          </p>
          <Link
            href="/auth/verify"
            className="inline-flex items-center justify-center rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20"
          >
            Use authenticator app
          </Link>
        </div>
      </section>
    </MobileShell>
  );
}
