import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { getBlogPostBySlug } from "@/lib/data/blog";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} — Achou Barato`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { title: post.title, description: post.excerpt, images: [post.coverImage] },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <nav className="mb-4 flex items-center gap-1.5 text-[12px] text-ink-400">
        <Link href="/" className="hover:text-brand">Início</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/blog" className="hover:text-brand">Blog</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="truncate text-ink-600">{post.title}</span>
      </nav>

      <span className="text-[11px] font-semibold uppercase tracking-wider text-brand">{post.categoryLabel}</span>
      <h1 className="mt-1 text-[26px] font-semibold leading-tight tracking-tight text-ink-900">{post.title}</h1>
      <p className="mt-2 text-[13px] text-ink-400">
        {new Date(post.publishedAt).toLocaleDateString("pt-BR")} · {post.readingTime} de leitura
      </p>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={post.coverImage} alt={post.title} className="mt-6 w-full rounded-2xl border border-line object-cover" />

      <div className="prose prose-sm mt-8 max-w-none space-y-4">
        {post.content.map((paragraph, i) => (
          <p key={i} className="text-[15px] leading-relaxed text-ink-700">
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  );
}
