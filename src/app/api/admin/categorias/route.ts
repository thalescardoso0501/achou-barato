import { NextRequest, NextResponse } from "next/server";
import { getAdminSupabase } from "@/lib/supabase";
import { getSession } from "@/lib/auth";
import { slugify } from "@/lib/utils";

export async function POST(req: NextRequest) {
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

  const { name } = await req.json();
  if (!name || !String(name).trim()) {
    return NextResponse.json({ error: "Nome da categoria é obrigatório." }, { status: 400 });
  }

  const { data, error } = await client
    .from("Category")
    .insert({ name, slug: slugify(name) })
    .select("id,name,slug")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ...data, productCount: 0 });
}
