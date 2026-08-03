import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Star, ChevronRight, Check, AlertTriangle } from "lucide-react";
import { ProductGallery } from "@/components/site/product-gallery";
import { ProductCard } from "@/components/site/product-card";
import { AffiliateLink } from "@/components/site/affiliate-link";
import { ViewTracker } from "@/components/site/view-tracker";
import { getPublishedProductBySlug, getPublishedProducts } from "@/lib/data/products";
import { getCategories } from "@/lib/data/categories";
import { formatBRL } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getPublishedProductBySlug(slug);
  if (!product) return {};

  const title = product.metaTitle || `${product.name} — Achou Barato`;
  const description =
    product.metaDescription || product.shortDescription || `Confira ${product.name} com ótimo preço.`;

  return {
    title,
    description,
    alternates: { canonical: `/produto/${product.slug}` },
    openGraph: {
      title,
      description,
      images: product.images[0] ? [product.images[0]] : undefined,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: product.images[0] ? [product.images[0]] : undefined,
    },
  };
}

export default async function ProdutoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getPublishedProductBySlug(slug);
  if (!product) notFound();

  const [categories, allProducts] = await Promise.all([getCategories(), getPublishedProducts()]);
  const category = categories.find((c) => c.id === product.categoryId);
  const related = allProducts
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 4);
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images,
    description: product.shortDescription,
    brand: product.brand ? { "@type": "Brand", name: product.brand } : undefined,
    aggregateRating: product.rating
      ? {
          "@type": "AggregateRating",
          ratingValue: product.rating,
          reviewCount: product.reviewsCount ?? 0,
        }
      : undefined,
    offers: {
      "@type": "Offer",
      priceCurrency: "BRL",
      price: product.price,
      availability: "https://schema.org/InStock",
      url: product.affiliateUrl,
    },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ViewTracker productId={product.id} />

      {/* Breadcrumb */}
      <nav className="mb-5 flex items-center gap-1.5 text-[12px] text-ink-400">
        <Link href="/" className="hover:text-brand">Início</Link>
        <ChevronRight className="h-3 w-3" />
        {category && (
          <>
            <Link href={`/categoria/${category.slug}`} className="hover:text-brand">
              {category.name}
            </Link>
            <ChevronRight className="h-3 w-3" />
          </>
        )}
        <span className="truncate text-ink-600">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <ProductGallery images={product.images} name={product.name} />

        <div>
          {product.brand && <p className="text-[13px] font-medium text-ink-400">{product.brand}</p>}
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink-900">{product.name}</h1>

          <div className="mt-3 flex items-center gap-2 text-[13px] text-ink-600">
            <span className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-amber text-amber" />
              <span className="font-medium text-ink-900">{product.rating?.toFixed(1) ?? "—"}</span>
            </span>
            <span className="text-ink-300">·</span>
            <span>{(product.reviewsCount ?? 0).toLocaleString("pt-BR")} avaliações</span>
            <span className="text-ink-300">·</span>
            <span>{(product.salesCount ?? 0).toLocaleString("pt-BR")} vendidos</span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-semibold tracking-tight text-ink-900">
              {formatBRL(product.price)}
            </span>
            {hasDiscount && (
              <span className="text-[15px] text-ink-400 line-through">
                {formatBRL(product.originalPrice!)}
              </span>
            )}
          </div>

          {product.shortDescription && (
            <p className="mt-4 text-[14px] leading-relaxed text-ink-600">{product.shortDescription}</p>
          )}

          <AffiliateLink productId={product.id} href={product.affiliateUrl} />
          <p className="mt-2 text-center text-[12px] text-ink-400">
            Você será redirecionado para a Shopee para finalizar a compra com segurança.
          </p>

          {product.benefits && product.benefits.length > 0 && (
            <div className="mt-8">
              <h2 className="mb-3 text-[14px] font-semibold text-ink-900">Benefícios</h2>
              <ul className="space-y-2">
                {product.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-[13px] text-ink-600">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {b}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {product.fullDescription && (
        <div className="mt-10 max-w-3xl border-t border-line pt-8">
          <h2 className="mb-3 text-[16px] font-semibold text-ink-900">Descrição completa</h2>
          <p className="whitespace-pre-line text-[14px] leading-relaxed text-ink-600">{product.fullDescription}</p>
        </div>
      )}

      {product.specifications && product.specifications.length > 0 && (
        <div className="mt-10 max-w-3xl border-t border-line pt-8">
          <h2 className="mb-3 text-[16px] font-semibold text-ink-900">Especificações</h2>
          <dl className="divide-y divide-line rounded-xl border border-line">
            {product.specifications.map((s) => (
              <div key={s.key} className="flex justify-between px-4 py-2.5 text-[13px]">
                <dt className="text-ink-400">{s.key}</dt>
                <dd className="font-medium text-ink-900">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {product.faq && product.faq.length > 0 && (
        <div className="mt-10 max-w-3xl border-t border-line pt-8">
          <h2 className="mb-3 text-[16px] font-semibold text-ink-900">Perguntas frequentes</h2>
          <div className="space-y-2">
            {product.faq.map((f) => (
              <details key={f.question} className="rounded-lg border border-line px-4 py-3 open:bg-canvas">
                <summary className="cursor-pointer list-none text-[13px] font-medium text-ink-900">
                  {f.question}
                </summary>
                <p className="mt-2 text-[13px] text-ink-600">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      )}

      <div className="mt-10 flex items-start gap-2 rounded-xl border border-line bg-canvas px-4 py-3 text-[12px] text-ink-500">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
        Preço e disponibilidade sujeitos a alteração — o valor exibido na Shopee no momento da compra é o
        que vale.
      </div>

      {related.length > 0 && (
        <div className="mt-14 border-t border-line pt-10">
          <h2 className="mb-4 text-[18px] font-semibold tracking-tight text-ink-900">Produtos relacionados</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
