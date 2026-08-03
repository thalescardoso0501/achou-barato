import { Image as ImageIcon } from "lucide-react";
import { AdminPage } from "@/components/admin/admin-page";
import { EmptyState } from "@/components/admin/empty-state";

export default function BannersPage() {
  return (
    <AdminPage title="Banners" description="Banners promocionais da home e categorias">
      <EmptyState
        icon={ImageIcon}
        title="Nenhum banner cadastrado"
        description="Adicione banners para a home, meio de página ou topo de categorias, com imagem e link de destino."
        actionLabel="Novo banner"
      />
    </AdminPage>
  );
}
