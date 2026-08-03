import { Badge } from "@/components/ui/badge";
import type { ProductStatus } from "@/lib/types";

const map: Record<ProductStatus, { label: string; variant: "brand" | "amber" | "red" }> = {
  PUBLICADO: { label: "Publicado", variant: "brand" },
  RASCUNHO: { label: "Rascunho", variant: "amber" },
  OCULTO: { label: "Oculto", variant: "red" },
};

export function StatusBadge({ status }: { status: ProductStatus }) {
  const { label, variant } = map[status];
  return (
    <Badge variant={variant} dot>
      {label}
    </Badge>
  );
}
