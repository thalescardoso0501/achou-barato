import { getPublicSupabase, getAdminSupabase } from "@/lib/supabase";
import { categories as mockCategories } from "@/lib/mock-data";
import type { Category } from "@/lib/types";

async function withProductCounts(
  client: ReturnType<typeof getPublicSupabase>,
  rows: { id: string; name: string; slug: string }[],
  statusFilter: string | null
): Promise<Category[]> {
  let query = client!.from("Product").select("categoryId");
  if (statusFilter) query = query.eq("status", statusFilter);
  const { data: prods } = await query;

  const counts: Record<string, number> = {};
  (prods ?? []).forEach((p) => {
    const catId = (p as { categoryId: string | null }).categoryId;
    if (catId) counts[catId] = (counts[catId] ?? 0) + 1;
  });

  return rows.map((c) => ({ id: c.id, name: c.name, slug: c.slug, productCount: counts[c.id] ?? 0 }));
}

/** Categorias com contagem de produtos publicados — usado no site público. */
export async function getCategories(): Promise<Category[]> {
  const client = getPublicSupabase();
  if (!client) return mockCategories;

  const { data, error } = await client.from("Category").select("id,name,slug").order("name");
  if (error || !data) {
    if (error) console.warn("Supabase indisponível para categorias, usando dados mock:", error.message);
    return mockCategories;
  }
  return withProductCounts(client, data, "PUBLICADO");
}

/** Categorias com contagem de todos os produtos — usado no painel admin. */
export async function getCategoriesAdmin(): Promise<Category[]> {
  const client = getAdminSupabase();
  if (!client) return mockCategories;

  const { data, error } = await client.from("Category").select("id,name,slug").order("name");
  if (error || !data) {
    if (error) console.warn("Supabase (admin) indisponível para categorias, usando dados mock:", error.message);
    return mockCategories;
  }
  return withProductCounts(client, data, null);
}
