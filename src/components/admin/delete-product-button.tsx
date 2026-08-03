"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, Loader2 } from "lucide-react";

export function DeleteProductButton({ id, name }: { id: string; name: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (!confirm(`Excluir "${name}"? Essa ação não pode ser desfeita.`)) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/produtos/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        alert(data.error ?? "Não foi possível excluir o produto.");
        setLoading(false);
        return;
      }
      router.refresh();
    } catch {
      alert("Não foi possível excluir o produto.");
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="text-ink-400 transition-colors hover:text-red disabled:opacity-50"
      title="Excluir produto"
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
    </button>
  );
}
