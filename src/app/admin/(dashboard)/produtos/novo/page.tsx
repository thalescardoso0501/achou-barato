import { AdminPage } from "@/components/admin/admin-page";
import { ProductForm } from "@/components/admin/product-form";
import { getCategoriesAdmin } from "@/lib/data/categories";
import type { ProductFormValues } from "@/lib/validations/product";

const emptyProduct: ProductFormValues = {
  name: "",
  slug: "",
  brand: "",
  categoryId: "",
  price: 0,
  originalPrice: undefined,
  productUrl: "",
  affiliateUrl: "",
  shortDescription: "",
  fullDescription: "",
  benefits: [],
  specifications: [],
  faq: [],
  tags: [],
  images: [],
  metaTitle: "",
  metaDescription: "",
  status: "RASCUNHO",
};

export default async function NovoProdutoPage() {
  const categories = await getCategoriesAdmin();
  return (
    <AdminPage
      title="Novo produto"
      description="Preencha manualmente ou use o Importador para trazer os dados automaticamente"
    >
      <ProductForm mode="novo" defaultValues={emptyProduct} categories={categories} />
    </AdminPage>
  );
}
