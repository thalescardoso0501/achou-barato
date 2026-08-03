import { NextRequest, NextResponse } from "next/server";
import { getAdminSupabase } from "@/lib/supabase";
import { getSession } from "@/lib/auth";

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Não autenticado." }, { status: 401 });

  const client = getAdminSupabase();
  if (!client) {
    return NextResponse.json({ error: "SUPABASE_SERVICE_ROLE_KEY não configurada no .env." }, { status: 503 });
  }

  const { id } = await params;
  const { error } = await client.from("Category").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
