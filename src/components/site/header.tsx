"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import type { Category } from "@/lib/types";

export function SiteHeader({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) router.push(`/busca?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-brand text-white">
            <ShoppingBag className="h-4.5 w-4.5" />
          </div>
          <span className="hidden text-[15px] font-semibold tracking-tight text-ink-900 sm:block">
            Achou Barato
          </span>
        </Link>

        <form onSubmit={handleSearch} className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar achadinhos..."
            className="h-10 w-full rounded-full border border-line-strong bg-canvas px-9 text-sm text-ink-900 outline-none placeholder:text-ink-400 focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/15"
          />
        </form>

        <button
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-ink-600 hover:bg-canvas lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <nav className="hidden border-t border-line lg:block">
        <div className="mx-auto flex max-w-6xl items-center gap-5 px-6 py-2.5">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/categoria/${c.slug}`}
              className="whitespace-nowrap text-[13px] font-medium text-ink-600 transition-colors hover:text-brand"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </nav>

      {mobileOpen && (
        <nav className="border-t border-line px-4 py-3 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {categories.map((c) => (
              <Link
                key={c.id}
                href={`/categoria/${c.slug}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg bg-canvas px-3 py-2 text-[13px] font-medium text-ink-700"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
