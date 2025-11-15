import Link from "next/link";
import { MobileShell } from "@/components/mobile-shell";
import { doctors } from "@/lib/data";
import { Pill } from "@/components/pill";

const sortOptions = ["Best match", "Earliest slot", "Fee: Low to High", "Rating"];

export default function DoctorsDirectoryPage() {
  return (
    <MobileShell
      title="AviCure specialist network"
      subtitle="Curated + credentialed doctors with outcome-linked programs."
      backHref="/patient/search"
      actions={
        <button className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white">
          Filter
        </button>
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {sortOptions.map((option) => (
            <button
              key={option}
              className="rounded-full bg-white/10 px-3 py-1 text-xs text-white transition hover:bg-white/20"
            >
              {option}
            </button>
          ))}
        </div>
        <div className="space-y-3">
          {doctors.map((doctor) => (
            <Link
              key={doctor.id}
              href={`/patient/doctors/${doctor.id}`}
              className="block space-y-3 rounded-3xl bg-white/5 p-5 ring-1 ring-white/10 transition hover:bg-white/10"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold text-white">{doctor.name}</h2>
                  <p className="text-sm text-white/70">
                    {doctor.speciality} · {doctor.experience}
                  </p>
                </div>
                <Pill tone="emerald">{doctor.rating}★</Pill>
              </div>
              <p className="text-sm text-white/70">{doctor.bio}</p>
              <div className="flex flex-wrap gap-2 text-xs text-white/60">
                {doctor.languages.map((lang) => (
                  <span key={lang} className="rounded-full bg-white/10 px-3 py-1">
                    {lang}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between text-sm font-medium text-white/80">
                <span>Consultation ₹{doctor.consultationFee}</span>
                <span>Next slot · {doctor.nextAvailableSlot}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </MobileShell>
  );
}
