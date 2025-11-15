import Link from "next/link";
import { ReactNode } from "react";

export type ListCardProps = {
  title: string;
  subtitle?: string;
  meta?: string;
  href?: string;
  badge?: ReactNode;
  footer?: ReactNode;
  icon?: ReactNode;
};

export function ListCard({
  title,
  subtitle,
  meta,
  href,
  badge,
  footer,
  icon,
}: ListCardProps) {
  const content = (
    <div className="flex w-full items-center gap-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/5 transition hover:bg-white/10">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/40 to-emerald-500/40 text-lg font-semibold text-white">
        {icon}
      </div>
      <div className="flex flex-1 flex-col gap-1 text-left">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-white sm:text-base">
            {title}
          </h3>
          {badge}
        </div>
        {subtitle ? (
          <p className="text-xs text-white/70 sm:text-sm">{subtitle}</p>
        ) : null}
      </div>
      {meta ? (
        <div className="text-right text-xs font-medium text-emerald-200 sm:text-sm">
          {meta}
        </div>
      ) : null}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block">
        {content}
        {footer}
      </Link>
    );
  }

  return (
    <div className="block">
      {content}
      {footer}
    </div>
  );
}
