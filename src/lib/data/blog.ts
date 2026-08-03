import { getPublicSupabase } from "@/lib/supabase";
import { blogPosts as mockBlogPosts, type BlogPost } from "@/lib/mock-blog";

function mapRow(row: Record<string, unknown>): BlogPost {
  const createdAt = row.createdAt as string;
  return {
    id: row.id as string,
    title: row.title as string,
    slug: row.slug as string,
    excerpt: (row.excerpt as string) ?? "",
    content: ((row.content as string) ?? "").split("\n\n"),
    categoryLabel: "Blog",
    coverImage: (row.coverImage as string) ?? "",
    publishedAt: createdAt,
    readingTime: `${Math.max(2, Math.round((((row.content as string) ?? "").length || 0) / 800))} min`,
  };
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const client = getPublicSupabase();
  if (!client) return mockBlogPosts;

  const { data, error } = await client
    .from("BlogPost")
    .select("id,title,slug,excerpt,content,coverImage,createdAt")
    .eq("status", "PUBLICADO")
    .order("createdAt", { ascending: false });

  if (error || !data) {
    if (error) console.warn("Supabase indisponível para o blog, usando dados mock:", error.message);
    return mockBlogPosts;
  }
  return data.map(mapRow);
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const client = getPublicSupabase();
  if (!client) return mockBlogPosts.find((p) => p.slug === slug) ?? null;

  const { data, error } = await client
    .from("BlogPost")
    .select("id,title,slug,excerpt,content,coverImage,createdAt")
    .eq("slug", slug)
    .eq("status", "PUBLICADO")
    .maybeSingle();

  if (error || !data) {
    if (error) console.warn("Supabase indisponível para o post, usando dados mock:", error.message);
    return mockBlogPosts.find((p) => p.slug === slug) ?? null;
  }
  return mapRow(data);
}
