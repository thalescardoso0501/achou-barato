import { getPublicSupabase, getAdminSupabase } from "@/lib/supabase";
import { products as mockProducts } from "@/lib/mock-data";
import type { Product } from "@/lib/types";

// PostgREST devolve `numeric` como string (pra não perder precisão) — convertemos aqui.
function mapRow(row: Record<string, unknown>): Product {
  return {
    id: row.id as string,
    name: row.name as string,
    slug: row.slug as string,
    brand: (row.brand as string) ?? undefined,
    price: Number(row.price),
    originalPrice: row.originalPrice != null ? Number(row.originalPrice) : undefined,
    categoryId: (row.categoryId as string) ?? null,
    shortDescription: (row.shortDescription as string) ?? undefined,
    fullDescription: (row.fullDescription as string) ?? undefined,
    benefits: (row.benefits as string[]) ?? undefined,
    specifications: (row.specifications as Product["specifications"]) ?? undefined,
    faq: (row.faq as Product["faq"]) ?? undefined,
    tags: (row.tags as string[]) ?? [],
    images: (row.images as string[]) ?? [],
    productUrl: row.productUrl as string,
    affiliateUrl: row.affiliateUrl as string,
    rating: row.rating != null ? Number(row.rating) : undefined,
    reviewsCount: (row.reviewsCount as number) ?? 0,
    salesCount: (row.salesCount as number) ?? 0,
    metaTitle: (row.metaTitle as string) ?? undefined,
    metaDescription: (row.metaDescription as string) ?? undefined,
    keywords: (row.keywords as string[]) ?? undefined,
    viewsCount: (row.viewsCount as number) ?? 0,
    clicksCount: (row.clicksCount as number) ?? 0,
    status: row.status as Product["status"],
    featured: (row.featured as boolean) ?? false,
    createdAt: row.createdAt as string,
    updatedAt: row.updatedAt as string,
  };
}

const SELECT_COLUMNS =
  "id,name,slug,brand,price,originalPrice,categoryId,shortDescription,fullDescription,benefits,specifications,faq,tags,images,productUrl,affiliateUrl,rating,reviewsCount,salesCount,metaTitle,metaDescription,keywords,viewsCount,clicksCount,status,featured,createdAt,updatedAt";

/** Produtos publicados — usado pelo site público (respeita RLS via anon key). */
export async function getPublishedProducts(): Promise<Product[]> {
  const client = getPublicSupabase();
  if (!client) return mockProducts.filter((p) => p.status === "PUBLICADO");

  const { data, error } = await client
    .from("Product")
    .select(SELECT_COLUMNS)
    .eq("status", "PUBLICADO")
    .order("createdAt", { ascending: false });

  if (error) {
    console.warn("Supabase indisponível para produtos, usando dados mock:", error.message);
    return mockProducts.filter((p) => p.status === "PUBLICADO");
  }
  return (data ?? []).map(mapRow);
}

/** Um produto publicado pelo slug — usado na página de produto do site. */
export async function getPublishedProductBySlug(slug: string): Promise<Product | null> {
  const client = getPublicSupabase();
  if (!client) return mockProducts.find((p) => p.slug === slug && p.status === "PUBLICADO") ?? null;

  const { data, error } = await client
    .from("Product")
    .select(SELECT_COLUMNS)
    .eq("slug", slug)
    .eq("status", "PUBLICADO")
    .maybeSingle();

  if (error || !data) {
    if (error) console.warn("Supabase indisponível para produto, usando dados mock:", error.message);
    return mockProducts.find((p) => p.slug === slug && p.status === "PUBLICADO") ?? null;
  }
  return mapRow(data);
}

/** Todos os produtos, qualquer status — usado no painel admin (bypassa RLS via service role). */
export async function getAllProductsAdmin(): Promise<Product[]> {
  const client = getAdminSupabase();
  if (!client) return mockProducts;

  const { data, error } = await client
    .from("Product")
    .select(SELECT_COLUMNS)
    .order("createdAt", { ascending: false });

  if (error) {
    console.warn("Supabase (admin) indisponível para produtos, usando dados mock:", error.message);
    return mockProducts;
  }
  return (data ?? []).map(mapRow);
}

/** Um produto por ID, qualquer status — usado na tela de edição do admin. */
export async function getProductByIdAdmin(id: string): Promise<Product | null> {
  const client = getAdminSupabase();
  if (!client) return mockProducts.find((p) => p.id === id) ?? null;

  const { data, error } = await client.from("Product").select(SELECT_COLUMNS).eq("id", id).maybeSingle();

  if (error || !data) {
    if (error) console.warn("Supabase (admin) indisponível para produto, usando dados mock:", error.message);
    return mockProducts.find((p) => p.id === id) ?? null;
  }
  return mapRow(data);
}
