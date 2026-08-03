"use client";

import { useState } from "react";
import { Menu, ShoppingBag } from "lucide-react";
import { AdminSidebar } from "@/components/admin/sidebar";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-canvas">
      <AdminSidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col overflow-y-auto">
        {/* Faixa só no mobile, com o botão de abrir o menu */}
        <div className="flex h-12 shrink-0 items-center gap-2.5 border-b border-line bg-surface px-4 lg:hidden">
          <button
            onClick={() => setMobileOpen(true)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-600 hover:bg-canvas"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-1.5">
            <div className="flex h-5 w-5 items-center justify-center rounded bg-brand text-white">
              <ShoppingBag className="h-3 w-3" />
            </div>
            <span className="text-[13px] font-semibold text-ink-900">Achou Barato</span>
          </div>
        </div>

        {children}
      </div>
    </div>
  );
}
