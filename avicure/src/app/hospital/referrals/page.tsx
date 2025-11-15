import { MobileShell } from "@/components/mobile-shell";

const referrals = [
  {
    id: "REF-981",
    patient: "Avi Sharma",
    department: "Cardiology",
    status: "Admission ETA 30m",
    notes: "Tele triage complete · Labs uploaded",
  },
  {
    id: "REF-982",
    patient: "Sana Malik",
    department: "Cardiology",
    status: "Insurance pre-auth pending",
    notes: "Need verification for cashless limit",
  },
];

export default function HospitalReferralsPage() {
  return (
    <MobileShell
      title="Referral queue"
      subtitle="Coordinate incoming network referrals and assign beds instantly."
      backHref="/hospital/dashboard"
    >
      <div className="space-y-3">
        {referrals.map((referral) => (
          <div key={referral.id} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
            <div className="flex items-center justify-between text-sm text-white">
              <span className="font-semibold">
                {referral.patient} · {referral.department}
              </span>
              <span className="text-xs text-emerald-200">{referral.status}</span>
            </div>
            <p className="mt-1 text-xs text-white/60">{referral.notes}</p>
          </div>
        ))}
      </div>
    </MobileShell>
  );
}
