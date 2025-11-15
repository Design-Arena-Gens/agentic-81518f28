import { rolePanels } from "@/lib/data";

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-200">
          AviCure super-app
        </span>
        <h1 className="text-3xl font-semibold tracking-tight text-white">
          One connected healthcare universe for every role.
        </h1>
        <p className="text-sm leading-6 text-white/70">
          Join AviCure and switch seamlessly between patient care journeys,
          smart telehealth clinics, lab logistics, hospital command centers, and
          network operations with a single identity.
        </p>
      </div>
      <div className="grid gap-4">
        <a
          href="/auth/login"
          className="flex items-center justify-between gap-3 rounded-3xl bg-white/5 p-5 text-left ring-1 ring-white/10 transition hover:bg-white/10"
        >
          <div>
            <p className="text-sm font-medium text-white">Already onboarded?</p>
            <p className="text-xs text-white/70">
              Continue with email, phone OTP or your enterprise credentials.
            </p>
          </div>
          <span className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-950">
            Sign in
          </span>
        </a>
        <div className="grid gap-4">
          {rolePanels.map((panel) => (
            <a
              key={panel.role}
              href={panel.href}
              className={`rounded-3xl bg-gradient-to-br ${panel.gradient} p-[1px] shadow-lg`}
            >
              <div className="h-full w-full rounded-[calc(theme(borderRadius.3xl)-2px)] bg-slate-950/95 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold text-white">
                      {panel.role} console
                    </h2>
                    <p className="mt-1 text-sm text-white/80">
                      {panel.description}
                    </p>
                  </div>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
                    Enter
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
      <div className="space-y-3 rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
          Unified login
        </h3>
        <p className="text-sm text-white/70">
          Secure by design with device binding, adaptive OTP, biometric WebAuthn
          and seamless context switching across roles without re-authentication.
        </p>
        <div className="flex flex-wrap gap-2 text-xs text-white/60">
          <span className="rounded-full bg-white/10 px-3 py-1">
            Email + Passwordless
          </span>
          <span className="rounded-full bg-white/10 px-3 py-1">Phone OTP</span>
          <span className="rounded-full bg-white/10 px-3 py-1">
            Google / Apple
          </span>
          <span className="rounded-full bg-white/10 px-3 py-1">
            Hospital SSO
          </span>
        </div>
      </div>
    </div>
  );
}
