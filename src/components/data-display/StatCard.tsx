import { Card, CardContent } from "@/components/ui/card";
import { ReactNode } from "react";

export function StatCard({
  label,
  value,
  hint,
  icon,
}: {
  label: string;
  value: string;
  hint?: string;
  icon?: ReactNode;
}) {
  return (
    <Card className="relative overflow-hidden">
      <div
        className="absolute inset-y-0 left-0 w-1"
        style={{ background: "linear-gradient(180deg, var(--xmas-red) 0%, var(--xmas-green) 100%)" }}
        aria-hidden
      />
      <CardContent className="flex items-start justify-between gap-3 py-5 pl-5">
        <div>
          <p className="text-sm text-brand-800/70">{label}</p>
          <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-brand-950">
            {value}
          </p>
          {hint ? <p className="mt-2 text-xs text-brand-800/60">{hint}</p> : null}
        </div>
        {icon ? (
          <div className="rounded-lg bg-gradient-to-br from-[var(--xmas-green)]/15 to-[var(--xmas-red)]/10 p-2 text-[var(--xmas-green)]">
            {icon}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
