"use client";

import { useState } from "react";
import { FolderTree, Plus, Trash2, Loader2, Info } from "lucide-react";
import { AdminTopbar } from "@/components/admin/topbar";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Category } from "@/lib/types";

export function CategoriasClient({ initialCategories }: { initialCategories: Category[] }) {
  const [categories, setCategories] = useState(initialCategories);
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function addCategory() {
    if (!name.trim()) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/categorias", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Não foi possível criar a categoria.");
        return;
      }
      setCategories((prev) => [...prev, data]);
      setName("");
    } catch {
      setError("Não foi possível criar a categoria. Verifique sua conexão.");
    } finally {
      setSaving(false);
    }
  }

  async function removeCategory(id: string) {
    if (!confirm("Excluir esta categoria? Produtos nela ficam sem categoria.")) return;
    setDeletingId(id);
    setError(null);
    try {
      const res = await fetch(`/api/admin/categorias/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Não foi possível excluir a categoria.");
        return;
      }
      setCategories((prev) => prev.filter((x) => x.id !== id));
    } catch {
      setError("Não foi possível excluir a categoria. Verifique sua conexão.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <>
      <AdminTopbar title="Categorias" description={`${categories.length} categorias cadastradas`} adminName="Administrador" />
      <div className="mx-auto w-full max-w-4xl px-6 py-6">
        {error && (
          <div className="mb-4 flex items-start gap-2 rounded-lg border border-red/30 bg-red-soft px-4 py-3 text-[13px] text-red">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        <Card className="mb-6">
          <div className="flex items-center gap-2 p-4">
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nome da nova categoria (ex: Beleza)"
              onKeyDown={(e) => e.key === "Enter" && addCategory()}
            />
            <Button variant="brand" onClick={addCategory} loading={saving}>
              <Plus className="h-4 w-4" /> Adicionar
            </Button>
          </div>
        </Card>

        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-line text-[12px] text-ink-400">
                <th className="px-5 py-3 font-medium">Categoria</th>
                <th className="px-5 py-3 font-medium">Slug</th>
                <th className="px-5 py-3 font-medium">Produtos</th>
                <th className="px-5 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c.id} className="border-b border-line last:border-0">
                  <td className="px-5 py-3 font-medium text-ink-900">
                    <span className="flex items-center gap-2">
                      <FolderTree className="h-4 w-4 text-ink-400" /> {c.name}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-ink-400">/{c.slug}</td>
                  <td className="px-5 py-3 tabular text-ink-600">{c.productCount}</td>
                  <td className="px-5 py-3 text-right">
                    <button
                      onClick={() => removeCategory(c.id)}
                      disabled={deletingId === c.id}
                      className="text-ink-400 hover:text-red disabled:opacity-50"
                    >
                      {deletingId === c.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                    </button>
                  </td>
                </tr>
              ))}
              {categories.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-5 py-10 text-center text-ink-400">
                    Nenhuma categoria cadastrada ainda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          </div>
        </Card>
      </div>
    </>
  );
}
