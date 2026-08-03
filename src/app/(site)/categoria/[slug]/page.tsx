import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/site/product-card";
import { getCategories } from "@/lib/data/categories";
import { getPublishedProducts } from "@/lib/data/products";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const categories = await getCategories();
  const category = categories.find((c) => c.slug === slug);
  if (!category) return {};
  return {
    title: `${category.name} — Achou Barato`,
    description: `Os melhores achadinhos de ${category.name.toLowerCase()} selecionados pelo Achou Barato.`,
    alternates: { canonical: `/categoria/${category.slug}` },
  };
}

export default async function CategoriaPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sort?: string }>;
}) {
  const { slug } = await params;
  const { sort = "relevancia" } = await searchParams;
  const [categories, products] = await Promise.all([getCategories(), getPublishedProducts()]);
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  let items = products.filter((p) => p.categoryId === category.id);

  if (sort === "menor-preco") items = [...items].sort((a, b) => a.price - b.price);
  if (sort === "maior-preco") items = [...items].sort((a, b) => b.price - a.price);
  if (sort === "mais-vendidos") items = [...items].sort((a, b) => (b.salesCount ?? 0) - (a.salesCount ?? 0));
  if (sort === "novidades") items = [...items].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));

  const sortOptions = [
    { value: "relevancia", label: "Relevância" },
    { value: "menor-preco", label: "Menor preço" },
    { value: "maior-preco", label: "Maior preço" },
    { value: "mais-vendidos", label: "Mais vendidos" },
    { value: "novidades", label: "Novidades" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <nav className="mb-3 flex items-center gap-1.5 text-[12px] text-ink-400">
        <Link href="/" className="hover:text-brand">Início</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-ink-600">{category.name}</span>
      </nav>

      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink-900">{category.name}</h1>
          <p className="mt-1 text-[13px] text-ink-400">{items.length} produtos encontrados</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {sortOptions.map((opt) => (
            <Link
              key={opt.value}
              href={`/categoria/${category.slug}?sort=${opt.value}`}
              className={`rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors ${
                sort === opt.value
                  ? "border-brand bg-brand-soft text-brand-strong"
                  : "border-line-strong text-ink-600 hover:bg-canvas"
              }`}
            >
              {opt.label}
            </Link>
          ))}
        </div>
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-line-strong py-16 text-center text-ink-400">
          Ainda não temos produtos publicados nesta categoria.
        </div>
      )}
    </div>
  );
}
