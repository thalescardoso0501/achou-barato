import Link from "next/link";
import { Package, FolderTree, Eye, TrendingUp, ArrowUpRight } from "lucide-react";
import { AdminPage } from "@/components/admin/admin-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/admin/status-badge";
import { getAllProductsAdmin } from "@/lib/data/products";
import { getCategoriesAdmin } from "@/lib/data/categories";
import { formatBRL } from "@/lib/utils";

export default async function DashboardPage() {
  const [products, categories] = await Promise.all([getAllProductsAdmin(), getCategoriesAdmin()]);
  const getCategoryById = (id: string | null) => categories.find((c) => c.id === id);

  const published = products.filter((p) => p.status === "PUBLICADO").length;
  const drafts = products.filter((p) => p.status === "RASCUNHO").length;
  const recent = [...products]
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    .slice(0, 6);
  const mostViewed = [...products].sort((a, b) => b.viewsCount - a.viewsCount).slice(0, 5);
  const totalViews = products.reduce((s, p) => s + p.viewsCount, 0);
  const totalClicks = products.reduce((s, p) => s + p.clicksCount, 0);
  const conversionRate = totalViews > 0 ? ((totalClicks / totalViews) * 100).toFixed(1) : "0";

  const stats = [
    { label: "Produtos cadastrados", value: products.length, icon: Package, hint: `${published} publicados` },
    { label: "Categorias ativas", value: categories.length, icon: FolderTree, hint: `${categories.filter((c) => c.productCount > 0).length} com produtos` },
    { label: "Visualizações totais", value: totalViews.toLocaleString("pt-BR"), icon: Eye, hint: `${totalClicks.toLocaleString("pt-BR")} cliques (${conversionRate}%)` },
    { label: "Rascunhos pendentes", value: drafts, icon: TrendingUp, hint: "aguardando revisão" },
  ];

  return (
    <AdminPage title="Dashboard" description="Resumo geral do catálogo Achou Barato">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="py-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[13px] text-ink-400">{s.label}</span>
                <s.icon className="h-4 w-4 text-ink-400" />
              </div>
              <p className="tabular text-2xl font-semibold tracking-tight text-ink-900">{s.value}</p>
              <p className="mt-1 text-[12px] text-ink-400">{s.hint}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Últimos produtos cadastrados</CardTitle>
            <Link href="/admin/produtos" className="flex items-center gap-1 text-[12px] font-medium text-brand hover:underline">
              Ver todos <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead>
                <tr className="border-b border-line text-[12px] text-ink-400">
                  <th className="px-5 py-2.5 font-medium">Produto</th>
                  <th className="px-5 py-2.5 font-medium">Categoria</th>
                  <th className="px-5 py-2.5 font-medium">Preço</th>
                  <th className="px-5 py-2.5 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((p) => (
                  <tr key={p.id} className="border-b border-line last:border-0">
                    <td className="px-5 py-3 font-medium text-ink-900">
                      <Link href={`/admin/produtos/${p.id}/editar`} className="hover:text-brand">
                        {p.name}
                      </Link>
                    </td>
                    <td className="px-5 py-3 text-ink-600">{getCategoryById(p.categoryId)?.name ?? "—"}</td>
                    <td className="px-5 py-3 tabular text-ink-600">{formatBRL(p.price)}</td>
                    <td className="px-5 py-3">
                      <StatusBadge status={p.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Mais visualizados</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {mostViewed.map((p, i) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className="tabular w-4 text-[12px] font-medium text-ink-400">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-medium text-ink-900">{p.name}</p>
                  <p className="text-[12px] text-ink-400">{p.viewsCount.toLocaleString("pt-BR")} visualizações · {p.clicksCount.toLocaleString("pt-BR")} cliques</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AdminPage>
  );
}
