import { NextRequest, NextResponse } from "next/server";
import { getAdminSupabase } from "@/lib/supabase";
import { getSession } from "@/lib/auth";
import { slugify } from "@/lib/utils";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Não autenticado." }, { status: 401 });

  const client = getAdminSupabase();
  if (!client) {
    return NextResponse.json(
      {
        error:
          "SUPABASE_SERVICE_ROLE_KEY não configurada no .env. Pegue essa chave em Project Settings → API no painel do Supabase e reinicie o servidor.",
      },
      { status: 503 }
    );
  }

  const { id } = await params;
  const body = await req.json();

  const row = {
    name: body.name,
    slug: body.slug || slugify(body.name),
    brand: body.brand || null,
    price: body.price,
    originalPrice: body.originalPrice || null,
    categoryId: body.categoryId || null,
    shortDescription: body.shortDescription || null,
    fullDescription: body.fullDescription || null,
    benefits: (body.benefits ?? []).map((b: { value: string }) => b.value).filter(Boolean),
    specifications: (body.specifications ?? []).filter((s: { key: string; value: string }) => s.key && s.value),
    faq: (body.faq ?? []).filter((f: { question: string; answer: string }) => f.question && f.answer),
    tags: (body.tags ?? []).map((t: { value: string }) => t.value).filter(Boolean),
    images: (body.images ?? []).map((i: { value: string }) => i.value).filter(Boolean),
    productUrl: body.productUrl,
    affiliateUrl: body.affiliateUrl,
    metaTitle: body.metaTitle || null,
    metaDescription: body.metaDescription || null,
    status: body.status || "RASCUNHO",
  };

  const { data, error } = await client.from("Product").update(row).eq("id", id).select("id,slug").single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ id: data.id, slug: data.slug });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Não autenticado." }, { status: 401 });

  const client = getAdminSupabase();
  if (!client) {
    return NextResponse.json({ error: "SUPABASE_SERVICE_ROLE_KEY não configurada no .env." }, { status: 503 });
  }

  const { id } = await params;
  const { error } = await client.from("Product").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
