import { ReactNode } from "react";

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="relative mb-6 overflow-hidden rounded-xl border border-surface-border bg-white/70 px-4 py-4 shadow-sm backdrop-blur sm:px-6">
      <div className="absolute inset-x-0 top-0 h-1 xmas-garland" aria-hidden />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-brand-950">
            {title}
          </h1>
          {description ? (
            <p className="mt-2 max-w-2xl text-sm text-brand-800/70">{description}</p>
          ) : null}
        </div>
        {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
      </div>
    </div>
  );
}
