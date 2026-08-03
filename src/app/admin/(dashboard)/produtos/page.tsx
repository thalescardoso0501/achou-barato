import Link from "next/link";
import { Plus, Search, Star } from "lucide-react";
import { AdminPage } from "@/components/admin/admin-page";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/admin/status-badge";
import { DeleteProductButton } from "@/components/admin/delete-product-button";
import { getAllProductsAdmin } from "@/lib/data/products";
import { getCategoriesAdmin } from "@/lib/data/categories";
import { formatBRL } from "@/lib/utils";

export default async function ProdutosPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; categoria?: string }>;
}) {
  const { q = "", status = "", categoria = "" } = await searchParams;
  const [products, categories] = await Promise.all([getAllProductsAdmin(), getCategoriesAdmin()]);
  const getCategoryById = (id: string | null) => categories.find((c) => c.id === id);

  const filtered = products.filter((p) => {
    const matchesQ = q ? p.name.toLowerCase().includes(q.toLowerCase()) : true;
    const matchesStatus = status ? p.status === status : true;
    const matchesCategoria = categoria ? p.categoryId === categoria : true;
    return matchesQ && matchesStatus && matchesCategoria;
  });

  return (
    <AdminPage
      title="Produtos"
      description={`${products.length} produtos no catálogo`}
      actions={
        <Link href="/admin/produtos/novo">
          <Button variant="brand" size="sm">
            <Plus className="h-4 w-4" /> Novo produto
          </Button>
        </Link>
      }
    >
      <form className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <Input name="q" defaultValue={q} placeholder="Buscar por nome..." className="pl-9" />
        </div>
        <Select name="status" defaultValue={status} className="sm:w-48">
          <option value="">Todos os status</option>
          <option value="PUBLICADO">Publicado</option>
          <option value="RASCUNHO">Rascunho</option>
          <option value="OCULTO">Oculto</option>
        </Select>
        <Select name="categoria" defaultValue={categoria} className="sm:w-52">
          <option value="">Todas as categorias</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </Select>
        <Button type="submit" variant="outline" size="md">
          Filtrar
        </Button>
      </form>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
        <table className="w-full text-left text-[13px]">
          <thead>
            <tr className="border-b border-line bg-canvas/50 text-[12px] text-ink-400">
              <th className="px-5 py-3 font-medium">Produto</th>
              <th className="px-5 py-3 font-medium">Categoria</th>
              <th className="px-5 py-3 font-medium">Preço</th>
              <th className="px-5 py-3 font-medium">Avaliação</th>
              <th className="px-5 py-3 font-medium">Visualizações</th>
              <th className="px-5 py-3 font-medium">Cliques</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-b border-line last:border-0 hover:bg-canvas/40">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="h-10 w-10 shrink-0 rounded-lg border border-line object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-medium text-ink-900">{p.name}</p>
                      <p className="truncate text-[12px] text-ink-400">{p.brand ?? "Sem marca"}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3 text-ink-600">{getCategoryById(p.categoryId)?.name ?? "—"}</td>
                <td className="px-5 py-3 tabular text-ink-600">{formatBRL(p.price)}</td>
                <td className="px-5 py-3 text-ink-600">
                  <span className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-amber text-amber" />
                    {p.rating?.toFixed(1) ?? "—"}
                  </span>
                </td>
                <td className="px-5 py-3 tabular text-ink-600">{p.viewsCount.toLocaleString("pt-BR")}</td>
                <td className="px-5 py-3 tabular text-ink-600">{p.clicksCount.toLocaleString("pt-BR")}</td>
                <td className="px-5 py-3">
                  <StatusBadge status={p.status} />
                </td>
                <td className="px-5 py-3 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <Link
                      href={`/admin/produtos/${p.id}/editar`}
                      className="text-[12px] font-medium text-brand hover:underline"
                    >
                      Editar
                    </Link>
                    <DeleteProductButton id={p.id} name={p.name} />
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-10 text-center text-ink-400">
                  Nenhum produto encontrado com esses filtros.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        </div>
      </Card>
    </AdminPage>
  );
}
