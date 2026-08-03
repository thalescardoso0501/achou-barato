import { Search } from "lucide-react";
import { ProductCard } from "@/components/site/product-card";
import { getPublishedProducts } from "@/lib/data/products";

export const metadata = { title: "Buscar — Achou Barato" };

export default async function BuscaPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim().toLowerCase();
  const products = await getPublishedProducts();

  const results = query
    ? products.filter((p) => {
        const haystack = [p.name, p.brand ?? "", ...(p.tags ?? [])].join(" ").toLowerCase();
        return haystack.includes(query);
      })
    : products;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center gap-2 text-[14px] text-ink-600">
        <Search className="h-4 w-4 text-ink-400" />
        {query ? (
          <span>
            {results.length} resultado{results.length !== 1 ? "s" : ""} para <strong className="text-ink-900">&quot;{q}&quot;</strong>
          </span>
        ) : (
          <span>Todos os produtos</span>
        )}
      </div>

      {results.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-line-strong py-16 text-center text-ink-400">
          Nenhum produto encontrado para essa busca. Tente outro termo.
        </div>
      )}
    </div>
  );
}
