import Link from "next/link";
import { notFound } from "next/navigation";
import { MobileShell } from "@/components/mobile-shell";
import { doctors } from "@/lib/data";

type DoctorBookingPageProps = {
  params: { id: string };
};

const calendarDays = [
  { day: "Mon", date: "08" },
  { day: "Tue", date: "09" },
  { day: "Wed", date: "10" },
  { day: "Thu", date: "11" },
  { day: "Fri", date: "12" },
  { day: "Sat", date: "13" },
];

const slots = {
  morning: ["8:30 AM", "9:00 AM", "9:30 AM", "10:30 AM"],
  evening: ["5:00 PM", "5:30 PM", "6:30 PM", "7:30 PM"],
};

export default function DoctorBookingPage({ params }: DoctorBookingPageProps) {
  const doctor = doctors.find((entry) => entry.id === params.id);

  if (!doctor) {
    notFound();
  }

  return (
    <MobileShell
      title={`Book ${doctor.name}`}
      subtitle={`${doctor.speciality} · Consultation ₹${doctor.consultationFee}`}
      backHref={`/patient/doctors/${doctor.id}`}
      actions={
        <Link
          href={`/patient/booking/${doctor.id}/payment`}
          className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-950"
        >
          Continue
        </Link>
      }
    >
      <section className="space-y-4">
        <div className="space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
            Choose date
          </h2>
          <div className="flex gap-3 overflow-x-auto pb-1">
            {calendarDays.map((item, index) => (
              <button
                key={`${item.day}-${item.date}`}
                className={`flex min-w-[64px] flex-col items-center gap-1 rounded-2xl border px-3 py-3 text-xs ${
                  index === 1
                    ? "border-emerald-400/60 bg-emerald-500/10 text-emerald-100"
                    : "border-white/10 bg-white/5 text-white/70"
                }`}
              >
                <span className="font-semibold">{item.day}</span>
                <span className="text-lg font-semibold">{item.date}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
            Pick slot
          </h2>
          <div className="space-y-2">
            <p className="text-xs text-white/50">Morning</p>
            <div className="flex flex-wrap gap-2">
              {slots.morning.map((slot) => (
                <button
                  key={slot}
                  className={`rounded-full px-3 py-2 text-xs ${
                    slot === "9:30 AM"
                      ? "bg-emerald-500 text-slate-950"
                      : "bg-white/10 text-white/80 hover:bg-white/20"
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-xs text-white/50">Evening</p>
            <div className="flex flex-wrap gap-2">
              {slots.evening.map((slot) => (
                <button
                  key={slot}
                  className="rounded-full bg-white/10 px-3 py-2 text-xs text-white/80 hover:bg-white/20"
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-white/70">
            Appointment format
          </h3>
          <div className="grid gap-2 text-xs text-white/70">
            <label className="flex items-center gap-3 rounded-xl bg-white/8 px-3 py-2">
              <input type="radio" name="mode" defaultChecked className="h-4 w-4" /> Video consult
              with remote vitals sync
            </label>
            <label className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2">
              <input type="radio" name="mode" className="h-4 w-4" /> In-clinic visit · AviCure
              Heart Center
            </label>
          </div>
        </div>
      </section>
    </MobileShell>
  );
}
