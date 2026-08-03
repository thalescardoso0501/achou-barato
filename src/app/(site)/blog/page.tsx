import Link from "next/link";
import { getBlogPosts } from "@/lib/data/blog";

export const metadata = { title: "Blog — Achou Barato" };

export default async function BlogIndexPage() {
  const blogPosts = await getBlogPosts();
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold tracking-tight text-ink-900">Blog</h1>
      <p className="mt-1 text-[14px] text-ink-400">Reviews, comparativos e guias de compra.</p>

      <div className="mt-8 space-y-6">
        {blogPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="flex flex-col gap-4 overflow-hidden rounded-xl border border-line transition-shadow hover:shadow-md sm:flex-row"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.coverImage}
              alt={post.title}
              className="h-44 w-full object-cover sm:h-auto sm:w-56 sm:shrink-0"
            />
            <div className="flex flex-col justify-center p-4 sm:p-0 sm:py-4 sm:pr-5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-brand">
                {post.categoryLabel}
              </span>
              <h2 className="mt-1 text-[16px] font-semibold text-ink-900">{post.title}</h2>
              <p className="mt-1.5 line-clamp-2 text-[13px] text-ink-600">{post.excerpt}</p>
              <p className="mt-2 text-[12px] text-ink-400">
                {new Date(post.publishedAt).toLocaleDateString("pt-BR")} · {post.readingTime} de leitura
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
