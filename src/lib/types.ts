export type ProductStatus = "PUBLICADO" | "RASCUNHO" | "OCULTO";

export type FaqItem = { question: string; answer: string };
export type SpecItem = { key: string; value: string };

export type Product = {
  id: string;
  name: string;
  slug: string;
  brand?: string;
  price: number;
  originalPrice?: number;
  categoryId: string | null;
  shortDescription?: string;
  fullDescription?: string;
  benefits?: string[];
  specifications?: SpecItem[];
  faq?: FaqItem[];
  tags?: string[];
  images: string[];
  productUrl: string;
  affiliateUrl: string;
  rating?: number;
  reviewsCount?: number;
  salesCount?: number;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  viewsCount: number;
  clicksCount: number;
  status: ProductStatus;
  featured?: boolean;
  createdAt: string;
  updatedAt: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  productCount: number;
};
