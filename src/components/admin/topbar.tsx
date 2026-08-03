import { LogOut } from "lucide-react";
import { logoutAction } from "@/app/admin/actions";

export function AdminTopbar({
  title,
  description,
  actions,
  adminName,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  adminName: string;
}) {
  const initials = adminName
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-line bg-surface px-6">
      <div>
        <h1 className="text-[15px] font-semibold tracking-tight text-ink-900">{title}</h1>
        {description && <p className="text-[13px] text-ink-400">{description}</p>}
      </div>

      <div className="flex items-center gap-3">
        {actions}
        <div className="mx-1 h-6 w-px bg-line" />
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-ink-900 text-[12px] font-semibold text-white">
            {initials}
          </div>
          <span className="hidden text-[13px] font-medium text-ink-700 sm:block">{adminName}</span>
        </div>
        <form action={logoutAction}>
          <button
            type="submit"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-400 transition-colors hover:bg-canvas hover:text-ink-900"
            title="Sair"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </form>
      </div>
    </header>
  );
}
