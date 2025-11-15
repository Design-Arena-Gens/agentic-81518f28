import Link from "next/link";
import { ReactNode } from "react";

type MobileShellProps = {
  title: string;
  subtitle?: string;
  backHref?: string;
  accent?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
};

export function MobileShell({
  title,
  subtitle,
  backHref,
  accent,
  actions,
  children,
}: MobileShellProps) {
  return (
    <div className="flex flex-1 flex-col gap-6 rounded-3xl bg-slate-900/70 p-6 shadow-xl ring-1 ring-white/10 backdrop-blur">
      <header className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {backHref ? (
              <Link
                href={backHref}
                className="rounded-full bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10"
              >
                Back
              </Link>
            ) : (
              <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-emerald-400 to-sky-500" />
            )}
            <div>
              <h1 className="text-lg font-semibold text-white sm:text-xl">
                {title}
              </h1>
              {subtitle ? (
                <p className="text-sm text-slate-300">{subtitle}</p>
              ) : null}
            </div>
          </div>
          {actions}
        </div>
        {accent}
      </header>
      <div className="flex-1 space-y-5">{children}</div>
    </div>
  );
}
