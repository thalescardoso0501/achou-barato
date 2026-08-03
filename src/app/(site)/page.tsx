import Link from "next/link";
import { Search, Truck, ShieldCheck, Tag, Sparkles } from "lucide-react";
import { Section } from "@/components/site/section";
import { ProductCard } from "@/components/site/product-card";
import { getCategories } from "@/lib/data/categories";
import { getPublishedProducts } from "@/lib/data/products";
import { categoryIcons } from "@/lib/category-icons";
import type { Product } from "@/lib/types";

export default async function HomePage() {
  const [categories, products] = await Promise.all([getCategories(), getPublishedProducts()]);

  const featured = products.filter((p) => p.featured);
  const bestSellers = [...products].sort((a, b) => (b.salesCount ?? 0) - (a.salesCount ?? 0)).slice(0, 8);
  const dailyPicks = products.filter((p) => p.originalPrice).slice(0, 8);
  const newest = [...products].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)).slice(0, 8);
  const viral = [...products].sort((a, b) => (b.viewsCount ?? 0) - (a.viewsCount ?? 0)).slice(0, 8);

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-canvas">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6 sm:py-20">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-[12px] font-medium text-brand-strong">
            <Sparkles className="h-3.5 w-3.5" /> Ofertas selecionadas todos os dias
          </span>
          <h1 className="mx-auto mt-5 max-w-2xl text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
            Os melhores achadinhos da internet em um só lugar
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-[15px] text-ink-600">
            Compare preços, veja avaliações reais e compre direto na Shopee com um clique.
          </p>

          <form action="/busca" className="mx-auto mt-7 flex max-w-xl items-center gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
              <input
                name="q"
                placeholder="O que você está procurando hoje?"
                className="h-12 w-full rounded-full border border-line-strong bg-white pl-11 pr-4 text-sm text-ink-900 outline-none placeholder:text-ink-400 focus:border-brand focus:ring-2 focus:ring-brand/15"
              />
            </div>
            <button
              type="submit"
              className="h-12 shrink-0 rounded-full bg-brand px-6 text-sm font-medium text-white hover:bg-brand-strong"
            >
              Buscar
            </button>
          </form>
        </div>
      </section>

      {/* Categorias */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h2 className="mb-4 text-[19px] font-semibold tracking-tight text-ink-900">Categorias</h2>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 lg:grid-cols-11">
          {categories.map((c) => {
            const Icon = categoryIcons[c.slug] ?? Tag;
            return (
              <Link
                key={c.id}
                href={`/categoria/${c.slug}`}
                className="flex flex-col items-center gap-2 rounded-xl border border-line bg-white p-3 text-center transition-colors hover:border-brand hover:bg-brand-soft"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-canvas text-ink-600">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <span className="text-[11px] font-medium leading-tight text-ink-700">{c.name}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {dailyPicks.length > 0 && (
        <Section title="Achadinhos do dia" subtitle="Ofertas com desconto selecionadas hoje" href="/busca?q=">
          <ProductGrid products={dailyPicks} />
        </Section>
      )}

      {bestSellers.length > 0 && (
        <Section title="Mais vendidos" subtitle="Os campeões de venda do catálogo" href="/busca?q=">
          <ProductGrid products={bestSellers} />
        </Section>
      )}

      {featured.length > 0 && (
        <Section title="Produtos em destaque" href="/busca?q=">
          <ProductGrid products={featured} />
        </Section>
      )}

      {newest.length > 0 && (
        <Section title="Novidades" subtitle="Acabaram de chegar ao catálogo" href="/busca?q=">
          <ProductGrid products={newest} />
        </Section>
      )}

      {viral.length > 0 && (
        <Section title="Produtos virais" subtitle="O que todo mundo está vendo agora" href="/busca?q=">
          <ProductGrid products={viral} />
        </Section>
      )}

      {/* Benefícios */}
      <section className="border-y border-line bg-canvas">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-10 sm:grid-cols-3 sm:px-6">
          {[
            { icon: Tag, title: "Preços comparados", desc: "Selecionamos os achadinhos com o melhor custo-benefício." },
            { icon: ShieldCheck, title: "Avaliações reais", desc: "Mostramos nota e volume de avaliações de cada produto." },
            { icon: Truck, title: "Compra direto na Shopee", desc: "Sem intermediários — você compra com a segurança da Shopee." },
          ].map((b) => (
            <div key={b.title} className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-brand">
                <b.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[14px] font-semibold text-ink-900">{b.title}</p>
                <p className="mt-0.5 text-[13px] text-ink-600">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h2 className="mb-6 text-center text-[19px] font-semibold tracking-tight text-ink-900">
          Perguntas frequentes
        </h2>
        <div className="space-y-3">
          {[
            {
              q: "O Achou Barato vende os produtos diretamente?",
              a: "Não. Somos um catálogo de afiliados — ao clicar em \"Ver oferta\", você é levado direto para a página do produto na Shopee, onde a compra é feita com toda a segurança da plataforma.",
            },
            {
              q: "Os preços mostrados são sempre atualizados?",
              a: "Trabalhamos para manter os preços atualizados, mas o valor final é sempre o exibido na página da Shopee no momento da compra.",
            },
            {
              q: "Como vocês escolhem os produtos do catálogo?",
              a: "Priorizamos produtos com boa avaliação, volume relevante de vendas e preço competitivo dentro de cada categoria.",
            },
          ].map((item) => (
            <details key={item.q} className="group rounded-xl border border-line px-4 py-3 open:bg-canvas">
              <summary className="cursor-pointer list-none text-[14px] font-medium text-ink-900">
                {item.q}
              </summary>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-600">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
