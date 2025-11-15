import Link from "next/link";
import { MobileShell } from "@/components/mobile-shell";

export default function VerifyPage() {
  return (
    <MobileShell
      title="Enter verification code"
      subtitle="We have sent a 6-digit OTP to +91 98765 43210"
      backHref="/auth/login"
      accent={
        <p className="rounded-2xl bg-white/5 px-4 py-3 text-sm text-white/70">
          This device will be trusted for 30 days. A push notification has also been
          delivered to your AviCure mobile app for biometric approval.
        </p>
      }
      actions={
        <Link
          href="/auth/login"
          className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white"
        >
          Switch method
        </Link>
      }
    >
      <form className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          {Array.from({ length: 6 }).map((_, index) => (
            <input
              key={index}
              maxLength={1}
              inputMode="numeric"
              className="h-14 w-12 rounded-2xl border border-white/10 bg-white/5 text-center text-xl font-semibold text-white outline-none focus:border-emerald-400/40 focus:ring-2 focus:ring-emerald-400/60"
            />
          ))}
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-emerald-500 px-3 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
        >
          Verify & Continue
        </button>
        <div className="text-xs text-white/60">
          Didn&apos;t get the code?{" "}
          <button className="text-emerald-200" type="button">
            Resend OTP
          </button>{" "}
          ·{" "}
          <button className="text-emerald-200" type="button">
            Get voice call
          </button>
        </div>
      </form>
      <div className="space-y-2 rounded-2xl bg-white/5 p-4 text-xs text-white/70 ring-1 ring-white/10">
        <p className="font-semibold text-white">Security best practices</p>
        <ul className="space-y-2">
          <li>• Never share the OTP or approve login requests you did not initiate.</li>
          <li>• Activate authenticator app access in Profile &gt; Security.</li>
          <li>
            • Enterprise admins can define adaptive MFA policies for their organisations.
          </li>
        </ul>
      </div>
    </MobileShell>
  );
}
