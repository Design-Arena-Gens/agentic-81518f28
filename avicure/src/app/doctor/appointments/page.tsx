import Link from "next/link";
import { MobileShell } from "@/components/mobile-shell";

const appointments = [
  {
    time: "9:30 AM",
    patient: "Avi Sharma",
    mode: "Video consult",
    status: "Vitals synced",
  },
  {
    time: "10:00 AM",
    patient: "Neha Patel",
    mode: "In-clinic",
    status: "Labs pending",
  },
  {
    time: "11:00 AM",
    patient: "Rahul Jain",
    mode: "Video consult",
    status: "Follow-up summary auto-drafted",
  },
];

export default function DoctorAppointmentsPage() {
  return (
    <MobileShell
      title="Today&apos;s roster"
      subtitle="AI scribes and diagnostic previews prepared for each session."
      backHref="/doctor/dashboard"
      actions={
        <Link
          href="/doctor/queue"
          className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white"
        >
          Queue view
        </Link>
      }
    >
      <div className="space-y-3">
        {appointments.map((appt) => (
          <div key={appt.time} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
            <div className="flex items-center justify-between text-sm text-white">
              <span className="text-xs text-white/60">{appt.time}</span>
              <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs text-emerald-100">
                {appt.status}
              </span>
            </div>
            <p className="mt-2 text-sm font-semibold text-white">{appt.patient}</p>
            <p className="text-xs text-white/60">{appt.mode}</p>
            <Link
              href={`/doctor/patients/${appt.patient.toLowerCase().replace(" ", "-")}`}
              className="mt-3 inline-flex rounded-xl bg-emerald-500 px-3 py-2 text-xs font-semibold text-slate-950"
            >
              Launch consult
            </Link>
          </div>
        ))}
      </div>
    </MobileShell>
  );
}
