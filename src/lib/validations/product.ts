import { z } from "zod";

export const productFormSchema = z.object({
  name: z.string().min(3, "Informe o nome do produto"),
  slug: z.string().min(3, "Slug obrigatório"),
  brand: z.string().optional(),
  categoryId: z.string().min(1, "Selecione uma categoria"),
  price: z.coerce.number().positive("Informe um preço válido"),
  originalPrice: z.coerce.number().optional(),
  productUrl: z.string().url("Cole um link válido do produto na Shopee"),
  affiliateUrl: z.string().url("Cole um link de afiliado válido"),
  shortDescription: z.string().max(200, "Máximo de 200 caracteres").optional(),
  fullDescription: z.string().optional(),
  benefits: z.array(z.object({ value: z.string().min(1) })).optional(),
  specifications: z.array(z.object({ key: z.string().min(1), value: z.string().min(1) })).optional(),
  faq: z.array(z.object({ question: z.string().min(1), answer: z.string().min(1) })).optional(),
  tags: z.array(z.object({ value: z.string().min(1) })).optional(),
  images: z.array(z.object({ value: z.string().url() })).optional(),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  status: z.enum(["PUBLICADO", "RASCUNHO", "OCULTO"]),
});

export type ProductFormValues = z.infer<typeof productFormSchema>;
