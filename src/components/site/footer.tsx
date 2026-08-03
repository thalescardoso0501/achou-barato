import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import type { Category } from "@/lib/types";

export function SiteFooter({ categories }: { categories: Category[] }) {
  return (
    <footer className="border-t border-line bg-ink-900 text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-12 sm:grid-cols-4">
        <div className="col-span-2 sm:col-span-1">
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-brand">
              <ShoppingBag className="h-4 w-4" />
            </div>
            <span className="text-[14px] font-semibold">Achou Barato</span>
          </div>
          <p className="text-[13px] leading-relaxed text-white/60">
            Os melhores achadinhos da internet em um só lugar.
          </p>
        </div>

        <div>
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-wider text-white/40">Categorias</p>
          <ul className="space-y-2">
            {categories.slice(0, 6).map((c) => (
              <li key={c.id}>
                <Link href={`/categoria/${c.slug}`} className="text-[13px] text-white/70 hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-wider text-white/40">Site</p>
          <ul className="space-y-2">
            <li><Link href="/" className="text-[13px] text-white/70 hover:text-white">Início</Link></li>
            <li><Link href="/blog" className="text-[13px] text-white/70 hover:text-white">Blog</Link></li>
            <li><Link href="/busca" className="text-[13px] text-white/70 hover:text-white">Buscar</Link></li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-wider text-white/40">Aviso</p>
          <p className="text-[12px] leading-relaxed text-white/50">
            O Achou Barato participa do programa de afiliados da Shopee. Ao clicar em um link de oferta,
            podemos receber uma comissão sem custo adicional para você.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-4 text-center text-[12px] text-white/40">
        © {new Date().getFullYear()} Achou Barato. Todos os direitos reservados.
      </div>
    </footer>
  );
}
