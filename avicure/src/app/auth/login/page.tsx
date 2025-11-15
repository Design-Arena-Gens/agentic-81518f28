import Link from "next/link";
import { MobileShell } from "@/components/mobile-shell";

const socialProviders = [
  { label: "Continue with Google", slug: "google" },
  { label: "Continue with Apple", slug: "apple" },
];

export default function LoginPage() {
  return (
    <MobileShell
      title="Unified AviCure access"
      subtitle="Use your registered email, phone or enterprise SSO."
      backHref="/"
      actions={
        <Link
          href="/auth/profile-setup"
          className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-950"
        >
          Create account
        </Link>
      }
    >
      <section className="space-y-4">
        <form className="space-y-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
          <label className="space-y-1 text-xs font-medium text-white/80">
            Email
            <input
              type="email"
              placeholder="name@avicure.health"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none ring-emerald-400/60 focus:border-emerald-400/40 focus:ring-2"
            />
          </label>
          <label className="space-y-1 text-xs font-medium text-white/80">
            Password
            <input
              type="password"
              placeholder="Secure passphrase"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none ring-emerald-400/60 focus:border-emerald-400/40 focus:ring-2"
            />
          </label>
          <div className="flex items-center justify-between text-xs text-white/70">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="h-4 w-4 rounded border-white/20" />
              Remember this device
            </label>
            <Link href="/auth/forgot" className="text-emerald-200 hover:text-emerald-100">
              Forgot password?
            </Link>
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-500 px-3 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Sign in securely
          </button>
        </form>
        <div className="grid gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-white/70">
            OTP or passwordless
          </h2>
          <form className="space-y-3">
            <label className="space-y-1 text-xs font-medium text-white/80">
              Mobile number
              <div className="flex items-center gap-2">
                <span className="rounded-xl bg-white/5 px-3 py-2 text-sm text-white/80">
                  +91
                </span>
                <input
                  type="tel"
                  placeholder="98765 43210"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none ring-emerald-400/60 focus:border-emerald-400/40 focus:ring-2"
                />
              </div>
            </label>
            <button
              type="submit"
              className="w-full rounded-xl bg-white/10 px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Send OTP
            </button>
          </form>
          <p className="text-xs text-white/50">
            Device fingerprinting and adaptive risk scoring help us keep your account safe.
          </p>
        </div>
        <div className="space-y-2">
          {socialProviders.map((provider) => (
            <button
              key={provider.slug}
              className="w-full rounded-2xl bg-white/8 px-4 py-3 text-sm font-medium text-white hover:bg-white/12"
            >
              {provider.label}
            </button>
          ))}
        </div>
      </section>
    </MobileShell>
  );
}
