import { MobileShell } from "@/components/mobile-shell";

const legs = [
  {
    rider: "Kiran",
    cluster: "West",
    pickups: 9,
    eta: "45m",
    status: "In transit",
  },
  {
    rider: "Riya",
    cluster: "Midtown",
    pickups: 0,
    eta: "Completed",
    status: "At lab",
  },
];

export default function LabLogisticsPage() {
  return (
    <MobileShell
      title="Logistics console"
      subtitle="Track home collection, freezer conditions and rider movement."
      backHref="/lab/dashboard"
    >
      <section className="space-y-3">
        {legs.map((leg) => (
          <div key={leg.rider} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
            <div className="flex items-center justify-between text-sm text-white">
              <span className="font-semibold">{leg.rider}</span>
              <span className="text-xs text-white/60">{leg.status}</span>
            </div>
            <p className="text-xs text-white/60">
              Cluster: {leg.cluster} · Pickups left: {leg.pickups}
            </p>
            <p className="mt-2 text-xs text-emerald-200">ETA: {leg.eta}</p>
          </div>
        ))}
      </section>
      <section className="space-y-2 rounded-2xl bg-white/5 p-4 text-xs text-white/70 ring-1 ring-white/10">
        <p className="font-semibold text-white">Cold chain snapshot</p>
        <p>All coolboxes within 2-8°C band. No deviation alerts logged in last 6 hours.</p>
      </section>
    </MobileShell>
  );
}
