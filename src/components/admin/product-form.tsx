"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Sparkles, Save, ExternalLink, Info } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RepeatableField } from "@/components/admin/repeatable-field";
import { ImageUploadField } from "@/components/admin/image-upload-field";
import { SpecsField } from "@/components/admin/specs-field";
import { FaqField } from "@/components/admin/faq-field";
import { productFormSchema, type ProductFormValues } from "@/lib/validations/product";
import type { Category } from "@/lib/types";
import { slugify } from "@/lib/utils";

export function ProductForm({
  defaultValues,
  mode,
  categories,
  productId,
}: {
  defaultValues: ProductFormValues;
  mode: "novo" | "editar";
  categories: Category[];
  productId?: string;
}) {
  const router = useRouter();
  const [aiLoading, setAiLoading] = useState(false);
  const [aiNotice, setAiNotice] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saving, setSaving] = useState<"draft" | "publish" | null>(null);

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema) as unknown as Resolver<ProductFormValues>,
    defaultValues,
  });

  const name = watch("name");

  async function handleGenerateAI() {
    setAiLoading(true);
    setAiNotice(null);
    try {
      const values = getValues();
      const category = categories.find((c) => c.id === values.categoryId)?.name;
      const res = await fetch("/api/admin/gerar-ia", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          brand: values.brand,
          category,
          shortDescription: values.shortDescription,
        }),
      });
      const data = await res.json();

      if (data.warning) setAiNotice(data.warning);

      if (data.metaTitle) setValue("metaTitle", data.metaTitle);
      if (data.metaDescription) setValue("metaDescription", data.metaDescription);
      if (data.shortDescription) setValue("shortDescription", data.shortDescription);
      if (data.fullDescription) setValue("fullDescription", data.fullDescription);
      if (data.slug) setValue("slug", data.slug);
      if (Array.isArray(data.benefits)) {
        setValue(
          "benefits",
          data.benefits.map((b: string) => ({ value: b }))
        );
      }
      if (Array.isArray(data.faq)) {
        setValue("faq", data.faq);
      }
      if (Array.isArray(data.keywords)) {
        setValue(
          "tags",
          data.keywords.map((k: string) => ({ value: k }))
        );
      }
    } catch {
      setAiNotice("Não foi possível gerar conteúdo agora. Tente novamente em instantes.");
    } finally {
      setAiLoading(false);
    }
  }

  async function onSubmit(values: ProductFormValues, publish: boolean) {
    setSaving(publish ? "publish" : "draft");
    setSaveError(null);

    const payload = { ...values, status: publish ? "PUBLICADO" : values.status };
    const url = mode === "editar" && productId ? `/api/admin/produtos/${productId}` : "/api/admin/produtos";
    const method = mode === "editar" && productId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setSaveError(data.error ?? "Não foi possível salvar o produto.");
        setSaving(null);
        return;
      }

      router.push("/admin/produtos");
      router.refresh();
    } catch {
      setSaveError("Não foi possível salvar o produto. Verifique sua conexão e tente novamente.");
      setSaving(null);
    }
  }

  return (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      {saveError && (
        <div className="flex items-start gap-2 rounded-lg border border-red/30 bg-red-soft px-4 py-3 text-[13px] text-red">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          {saveError}
        </div>
      )}
      {aiNotice && (
        <div className="flex items-start gap-2 rounded-lg border border-amber/30 bg-amber-soft px-4 py-3 text-[13px] text-amber">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />

          {aiNotice}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Informações principais</CardTitle>
              <Button type="button" variant="brand" size="sm" onClick={handleGenerateAI} loading={aiLoading}>
                <Sparkles className="h-4 w-4" /> Gerar com IA
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Nome do produto</Label>
                <Input
                  {...register("name")}
                  onBlur={(e) => {
                    if (!getValues("slug")) setValue("slug", slugify(e.target.value));
                  }}
                  placeholder="Ex: Lola Rapunzel Tônico de Crescimento"
                />
                {errors.name && <p className="mt-1 text-[12px] text-red">{errors.name.message}</p>}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <Label>Slug (URL)</Label>
                  <Input {...register("slug")} placeholder="lola-rapunzel-tonico" />
                  <p className="mt-1 truncate text-[12px] text-ink-400">/produto/{watch("slug") || "..."}</p>
                </div>
                <div>
                  <Label>Marca</Label>
                  <Input {...register("brand")} placeholder="Ex: Lola Cosmetics" />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <Label>Categoria</Label>
                  <Select {...register("categoryId")}>
                    <option value="">Selecione...</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </Select>
                  {errors.categoryId && <p className="mt-1 text-[12px] text-red">{errors.categoryId.message}</p>}
                </div>
                <div>
                  <Label>Status</Label>
                  <Select {...register("status")}>
                    <option value="RASCUNHO">Rascunho</option>
                    <option value="PUBLICADO">Publicado</option>
                    <option value="OCULTO">Oculto</option>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <Label>Preço (R$)</Label>
                  <Input type="number" step="0.01" {...register("price")} placeholder="49,90" />
                  {errors.price && <p className="mt-1 text-[12px] text-red">{errors.price.message}</p>}
                </div>
                <div>
                  <Label>Preço original (opcional, para mostrar desconto)</Label>
                  <Input type="number" step="0.01" {...register("originalPrice")} placeholder="69,90" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Links</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Link do produto (Shopee)</Label>
                <Input {...register("productUrl")} placeholder="https://shopee.com.br/..." />
                {errors.productUrl && <p className="mt-1 text-[12px] text-red">{errors.productUrl.message}</p>}
                <p className="mt-1 text-[12px] text-ink-400">Usado apenas como referência pública do produto.</p>
              </div>
              <div>
                <Label>Link de afiliado</Label>
                <Input {...register("affiliateUrl")} placeholder="https://s.shopee.com.br/..." />
                {errors.affiliateUrl && <p className="mt-1 text-[12px] text-red">{errors.affiliateUrl.message}</p>}
                <p className="mt-1 flex items-center gap-1 text-[12px] text-brand">
                  <ExternalLink className="h-3 w-3" /> Este é o link que o botão &quot;Ver oferta&quot; vai abrir.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Galeria de imagens</CardTitle>
            </CardHeader>
            <CardContent>
              <ImageUploadField control={control} register={register} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Descrição</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Descrição curta</Label>
                <Textarea rows={2} {...register("shortDescription")} placeholder="Uma frase chamativa sobre o produto" />
              </div>
              <div>
                <Label>Descrição completa</Label>
                <Textarea rows={6} {...register("fullDescription")} placeholder="Descrição detalhada e persuasiva..." />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Benefícios</CardTitle>
            </CardHeader>
            <CardContent>
              <RepeatableField
                control={control}
                register={register}
                name="benefits"
                placeholder="Ex: Resultado em 15 dias de uso"
                addLabel="Adicionar benefício"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Especificações</CardTitle>
            </CardHeader>
            <CardContent>
              <SpecsField control={control} register={register} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Perguntas frequentes (FAQ)</CardTitle>
            </CardHeader>
            <CardContent>
              <FaqField control={control} register={register} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Tags</CardTitle>
            </CardHeader>
            <CardContent>
              <RepeatableField
                control={control}
                register={register}
                name="tags"
                placeholder="Ex: cabelo, crescimento"
                addLabel="Adicionar tag"
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle>Publicação</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                type="button"
                variant="brand"
                className="w-full"
                loading={saving === "publish"}
                onClick={handleSubmit((v) => onSubmit(v, true))}
              >
                <Save className="h-4 w-4" /> Publicar
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full"
                loading={saving === "draft"}
                onClick={handleSubmit((v) => onSubmit(v, false))}
              >
                Salvar como rascunho
              </Button>
              <p className="pt-1 text-[12px] text-ink-400">
                {mode === "novo" ? "O produto ainda não foi salvo." : "Alterações não publicadas ficam como rascunho."}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>SEO</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Meta title</Label>
                <Input {...register("metaTitle")} placeholder="Título para o Google" />
              </div>
              <div>
                <Label>Meta description</Label>
                <Textarea rows={3} {...register("metaDescription")} placeholder="Até 155 caracteres" />
              </div>
            </CardContent>
          </Card>

          {name && (
            <Card>
              <CardHeader>
                <CardTitle>Pré-visualização</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="line-clamp-1 text-[15px] font-medium text-brand">{watch("metaTitle") || name}</p>
                <p className="text-[12px] text-ink-400">achoubarato.com.br/produto/{watch("slug") || slugify(name)}</p>
                <p className="mt-1 line-clamp-2 text-[13px] text-ink-600">
                  {watch("metaDescription") || watch("shortDescription") || "Adicione uma descrição para SEO."}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </form>
  );
}
