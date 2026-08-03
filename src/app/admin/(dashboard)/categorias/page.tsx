import { CategoriasClient } from "./categorias-client";
import { getCategoriesAdmin } from "@/lib/data/categories";

export default async function CategoriasPage() {
  const categories = await getCategoriesAdmin();
  return <CategoriasClient initialCategories={categories} />;
}
