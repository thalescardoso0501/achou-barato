import { Newspaper } from "lucide-react";
import { AdminPage } from "@/components/admin/admin-page";
import { EmptyState } from "@/components/admin/empty-state";

export default function BlogPage() {
  return (
    <AdminPage title="Blog" description="Artigos, reviews e comparativos para SEO">
      <EmptyState
        icon={Newspaper}
        title="Nenhum artigo publicado ainda"
        description="Crie reviews, comparativos e guias de compra para atrair tráfego orgânico e complementar os produtos do catálogo."
        actionLabel="Novo artigo"
      />
    </AdminPage>
  );
}
