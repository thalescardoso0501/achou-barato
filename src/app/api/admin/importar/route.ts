import { NextRequest, NextResponse } from "next/server";
import * as cheerio from "cheerio";
import { slugify } from "@/lib/utils";

export const runtime = "nodejs";

// Importador best-effort: a Shopee renderiza boa parte do conteúdo via JavaScript
// e aplica proteção anti-bot, então nem sempre os metadados públicos (Open Graph)
// estarão disponíveis via uma simples requisição HTTP. Quando isso acontecer,
// devolvemos os campos que conseguimos e o restante fica em branco para
// preenchimento manual — conforme especificado no briefing.
export async function POST(req: NextRequest) {
  const { productUrl } = await req.json();

  if (!productUrl || typeof productUrl !== "string") {
    return NextResponse.json({ error: "Link do produto é obrigatório." }, { status: 400 });
  }

  let name = "";
  let images: string[] = [];
  let price: number | undefined;
  let description = "";
  const warnings: string[] = [];

  try {
    const res = await fetch(productUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml",
      },
      redirect: "follow",
      signal: AbortSignal.timeout(10000),
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const html = await res.text();
    const $ = cheerio.load(html);

    name = $('meta[property="og:title"]').attr("content")?.trim() ?? "";
    description = $('meta[property="og:description"]').attr("content")?.trim() ?? "";
    const ogImage = $('meta[property="og:image"]').attr("content");
    if (ogImage) images = [ogImage];

    const priceMeta = $('meta[property="product:price:amount"]').attr("content");
    if (priceMeta) price = Number(priceMeta);

    if (!name) warnings.push("Não encontrei o nome automaticamente — preencha manualmente.");
    if (images.length === 0) warnings.push("Não encontrei imagens automaticamente — adicione a galeria manualmente.");
    if (!price) warnings.push("Não encontrei o preço automaticamente — informe manualmente.");
  } catch {
    warnings.push(
      "Não foi possível acessar os dados públicos desse link automaticamente (a Shopee costuma bloquear leitura direta ou carregar o conteúdo via JavaScript). Preencha os campos manualmente abaixo."
    );
  }

  return NextResponse.json({
    name,
    slug: name ? slugify(name) : "",
    images,
    price,
    shortDescription: description,
    warnings,
  });
}
