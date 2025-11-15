import Link from "next/link";
import { MobileShell } from "@/components/mobile-shell";
import { LabsTable } from "./sections/labs-table";

export default function LabsDirectoryPage() {
  return (
    <MobileShell
      title="Book accredited diagnostics"
      subtitle="Compare turnaround, pricing and home collection availability."
      backHref="/patient/dashboard"
      actions={
        <Link
          href="/patient/dashboard"
          className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white"
        >
          Dashboard
        </Link>
      }
    >
      <LabsTable />
    </MobileShell>
  );
}
