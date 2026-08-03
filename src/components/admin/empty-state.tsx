import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-line-strong bg-surface px-6 py-16 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-canvas">
        <Icon className="h-5 w-5 text-ink-400" />
      </div>
      <h3 className="text-[15px] font-semibold text-ink-900">{title}</h3>
      <p className="mt-1 max-w-sm text-[13px] text-ink-400">{description}</p>
      {actionLabel && (
        <Button variant="brand" size="sm" className="mt-5">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
