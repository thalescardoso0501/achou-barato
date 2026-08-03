import { ImportadorClient } from "./importador-client";
import { getCategoriesAdmin } from "@/lib/data/categories";

export default async function ImportadorPage() {
  const categories = await getCategoriesAdmin();
  return <ImportadorClient categories={categories} />;
}
