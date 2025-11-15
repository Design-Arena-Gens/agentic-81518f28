import Link from "next/link";
import { labs } from "@/lib/data";
import { Pill } from "@/components/pill";
import { ListCard } from "@/components/list-card";

export function LabsTable() {
  return (
    <section className="space-y-4">
      <div className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">
          Filters
        </h2>
        <div className="mt-3 flex flex-wrap gap-2 text-xs text-white/80">
          <button className="rounded-full bg-white/10 px-3 py-1">Home collection</button>
          <button className="rounded-full bg-white/10 px-3 py-1">NABL</button>
          <button className="rounded-full bg-white/10 px-3 py-1">Under 12 hrs</button>
          <button className="rounded-full bg-white/10 px-3 py-1">Smart reports</button>
        </div>
      </div>
      <div className="space-y-3">
        {labs.map((lab) => (
          <ListCard
            key={lab.id}
            title={lab.name}
            subtitle={`${lab.accreditation.join(" · ")} · ${lab.turnaround}`}
            meta={`${lab.rating}★`}
            href={`/patient/labs/${lab.id}`}
            badge={
              lab.homeCollection ? (
                <Pill tone="sky">Home collection</Pill>
              ) : undefined
            }
            footer={
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-white/60">
                {lab.testsOffered.map((test) => (
                  <span key={test} className="rounded-full bg-white/10 px-3 py-1">
                    {test}
                  </span>
                ))}
                <Link
                  href={`/patient/labs/${lab.id}/book`}
                  className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-slate-950"
                >
                  Schedule sample
                </Link>
              </div>
            }
          />
        ))}
      </div>
    </section>
  );
}
