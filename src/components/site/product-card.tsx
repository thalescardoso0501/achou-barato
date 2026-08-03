import Link from "next/link";
import { Star } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatBRL } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPct = hasDiscount
    ? Math.round((1 - product.price / product.originalPrice!) * 100)
    : null;

  return (
    <Link
      href={`/produto/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-line bg-white transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-square overflow-hidden bg-canvas">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {discountPct && (
          <span className="absolute left-2 top-2 rounded-full bg-brand px-2 py-0.5 text-[11px] font-semibold text-white">
            -{discountPct}%
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <p className="line-clamp-2 min-h-[2.5rem] text-[13px] font-medium leading-tight text-ink-900">
          {product.name}
        </p>

        <div className="flex items-center gap-1 text-[12px] text-ink-400">
          <Star className="h-3.5 w-3.5 fill-amber text-amber" />
          {product.rating?.toFixed(1) ?? "—"}
          {product.salesCount ? <span>· {product.salesCount.toLocaleString("pt-BR")} vendidos</span> : null}
        </div>

        <div className="mt-auto flex items-baseline gap-2 pt-1">
          <span className="text-[16px] font-semibold tracking-tight text-ink-900">
            {formatBRL(product.price)}
          </span>
          {hasDiscount && (
            <span className="text-[12px] text-ink-400 line-through">{formatBRL(product.originalPrice!)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
