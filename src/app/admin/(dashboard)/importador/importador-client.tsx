"use client";

import { useState } from "react";
import { Download, Link2, ScanSearch, CheckCircle2, AlertTriangle } from "lucide-react";
import { AdminTopbar } from "@/components/admin/topbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ProductForm } from "@/components/admin/product-form";
import type { Category } from "@/lib/types";
import type { ProductFormValues } from "@/lib/validations/product";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, label: "Link", icon: Link2 },
  { id: 2, label: "Extração", icon: ScanSearch },
  { id: 3, label: "Revisão e publicação", icon: CheckCircle2 },
];

export function ImportadorClient({ categories }: { categories: Category[] }) {
  const [productUrl, setProductUrl] = useState("");
  const [affiliateUrl, setAffiliateUrl] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [loading, setLoading] = useState(false);
  const [warnings, setWarnings] = useState<string[]>([]);
  const [imported, setImported] = useState<ProductFormValues | null>(null);
  const currentStep = imported ? 3 : loading ? 2 : 1;

  async function handleImport() {
    setLoading(true);
    setWarnings([]);
    try {
      const res = await fetch("/api/admin/importar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productUrl }),
      });
      const data = await res.json();
      setWarnings(data.warnings ?? []);

      setImported({
        name: data.name ?? "",
        slug: data.slug ?? "",
        brand: "",
        categoryId,
        price: data.price ?? 0,
        originalPrice: undefined,
        productUrl,
        affiliateUrl,
        shortDescription: data.shortDescription ?? "",
        fullDescription: "",
        benefits: [],
        specifications: [],
        faq: [],
        tags: [],
        images: (data.images ?? []).map((i: string) => ({ value: i })),
        metaTitle: "",
        metaDescription: "",
        status: "RASCUNHO",
      });
    } catch {
      setWarnings(["Não foi possível importar agora. Preencha os dados manualmente abaixo."]);
      setImported({
        name: "",
        slug: "",
        brand: "",
        categoryId,
        price: 0,
        originalPrice: undefined,
        productUrl,
        affiliateUrl,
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
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <AdminTopbar
        title="Importador"
        description="Cole os links da Shopee e deixe o sistema puxar o que for possível automaticamente"
        adminName="Administrador"
      />
      <div className="mx-auto w-full max-w-6xl px-6 py-6">
        <div className="mb-6 flex items-center">
          {steps.map((s, i) => (
            <div key={s.id} className="flex flex-1 items-center last:flex-none">
              <div className="flex items-center gap-2">
                <div
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[13px] font-medium",
                    currentStep >= s.id
                      ? "border-brand bg-brand text-white"
                      : "border-line-strong bg-surface text-ink-400"
                  )}
                >
                  <s.icon className="h-4 w-4" />
                </div>
                <span
                  className={cn(
                    "text-[13px] font-medium",
                    currentStep >= s.id ? "text-ink-900" : "text-ink-400"
                  )}
                >
                  {s.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={cn("mx-3 h-px flex-1", currentStep > s.id ? "bg-brand" : "bg-line-strong")} />
              )}
            </div>
          ))}
        </div>

        {!imported && (
          <Card className="mx-auto max-w-2xl">
            <CardHeader>
              <CardTitle>Importar produto</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Link do produto (Shopee)</Label>
                <Input
                  value={productUrl}
                  onChange={(e) => setProductUrl(e.target.value)}
                  placeholder="https://shopee.com.br/produto/..."
                />
              </div>
              <div>
                <Label>Link de afiliado</Label>
                <Input
                  value={affiliateUrl}
                  onChange={(e) => setAffiliateUrl(e.target.value)}
                  placeholder="https://s.shopee.com.br/..."
                />
                <p className="mt-1 text-[12px] text-ink-400">
                  Este é o link que será usado no botão &quot;Ver oferta&quot; da página do produto.
                </p>
              </div>
              <div>
                <Label>Categoria</Label>
                <Select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
                  <option value="">Selecione ou confirme depois da importação</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </Select>
              </div>

              <Button
                variant="brand"
                className="w-full"
                loading={loading}
                disabled={!productUrl || !affiliateUrl}
                onClick={handleImport}
              >
                <Download className="h-4 w-4" /> Importar
              </Button>

              <p className="text-[12px] text-ink-400">
                Tentamos ler os dados públicos do link automaticamente. Como a Shopee costuma carregar o
                conteúdo via JavaScript e bloquear leitura direta, nem sempre tudo vem preenchido — o que
                faltar você completa na etapa seguinte, e depois pode usar o botão &quot;Gerar com IA&quot;
                para escrever a descrição, o SEO e o FAQ.
              </p>
            </CardContent>
          </Card>
        )}

        {imported && (
          <>
            {warnings.length > 0 && (
              <div className="mx-auto mb-6 max-w-2xl space-y-2">
                {warnings.map((w, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2 rounded-lg border border-amber/30 bg-amber-soft px-4 py-3 text-[13px] text-amber"
                  >
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    {w}
                  </div>
                ))}
              </div>
            )}
            <ProductForm mode="novo" defaultValues={imported} categories={categories} />
          </>
        )}
      </div>
    </>
  );
}
