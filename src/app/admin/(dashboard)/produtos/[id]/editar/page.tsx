import { notFound } from "next/navigation";
import { AdminPage } from "@/components/admin/admin-page";
import { ProductForm } from "@/components/admin/product-form";
import { getProductByIdAdmin } from "@/lib/data/products";
import { getCategoriesAdmin } from "@/lib/data/categories";
import type { ProductFormValues } from "@/lib/validations/product";

export default async function EditarProdutoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [product, categories] = await Promise.all([getProductByIdAdmin(id), getCategoriesAdmin()]);
  if (!product) notFound();

  const defaultValues: ProductFormValues = {
    name: product.name,
    slug: product.slug,
    brand: product.brand ?? "",
    categoryId: product.categoryId ?? "",
    price: product.price,
    originalPrice: product.originalPrice,
    productUrl: product.productUrl,
    affiliateUrl: product.affiliateUrl,
    shortDescription: product.shortDescription ?? "",
    fullDescription: product.fullDescription ?? "",
    benefits: (product.benefits ?? []).map((b) => ({ value: b })),
    specifications: product.specifications ?? [],
    faq: product.faq ?? [],
    tags: (product.tags ?? []).map((t) => ({ value: t })),
    images: product.images.map((i) => ({ value: i })),
    metaTitle: product.metaTitle ?? "",
    metaDescription: product.metaDescription ?? "",
    status: product.status,
  };

  return (
    <AdminPage title={product.name} description="Editar produto">
      <ProductForm mode="editar" defaultValues={defaultValues} categories={categories} productId={product.id} />
    </AdminPage>
  );
}
