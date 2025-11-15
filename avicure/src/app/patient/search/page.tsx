import Link from "next/link";
import { MobileShell } from "@/components/mobile-shell";
import { ListCard } from "@/components/list-card";
import { Pill } from "@/components/pill";
import { doctors, labs } from "@/lib/data";

const filters = ["Cardiology", "Endocrinology", "Dermatology", "Diagnostics", "Video visit"];

export default function PatientSearchPage() {
  return (
    <MobileShell
      title="Find doctors & diagnostics"
      subtitle="Search across AviCure partner specialists and accredited labs."
      backHref="/patient/dashboard"
      actions={
        <Link
          href="/patient/labs"
          className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white"
        >
          View labs
        </Link>
      }
    >
      <div className="space-y-4">
        <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
          <label className="space-y-2 text-xs font-medium text-white/80">
            <span>Search condition, doctor or test</span>
            <input
              type="search"
              placeholder="e.g., Diabetes reversal, lipid profile, pediatrics"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-emerald-400/40 focus:ring-2 focus:ring-emerald-400/60"
            />
          </label>
          <div className="mt-3 flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                className="rounded-full bg-white/10 px-3 py-1 text-xs text-white transition hover:bg-white/20"
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
              Doctors
            </h2>
            <Link href="/patient/doctors" className="text-xs text-emerald-200">
              View all
            </Link>
          </div>
          <div className="space-y-2">
            {doctors.map((doc) => (
              <ListCard
                key={doc.id}
                title={`${doc.name} · ${doc.speciality}`}
                subtitle={`${doc.experience} · Speaks ${doc.languages.join(", ")}`}
                meta={`₹${doc.consultationFee}`}
                href={`/patient/doctors/${doc.id}`}
                badge={<Pill tone="emerald">{doc.rating}★</Pill>}
              />
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
              Laboratories
            </h2>
            <Link href="/patient/labs" className="text-xs text-emerald-200">
              Compare
            </Link>
          </div>
          <div className="space-y-2">
            {labs.map((lab) => (
              <ListCard
                key={lab.id}
                title={lab.name}
                subtitle={`${lab.testsOffered.slice(0, 3).join(", ")} · ${lab.accreditation.join(
                  " · ",
                )}`}
                meta={lab.homeCollection ? "Home pickup" : "Center visit"}
                href={`/patient/labs/${lab.id}`}
                badge={<Pill tone="sky">{lab.rating}★</Pill>}
              />
            ))}
          </div>
        </div>
      </div>
    </MobileShell>
  );
}
