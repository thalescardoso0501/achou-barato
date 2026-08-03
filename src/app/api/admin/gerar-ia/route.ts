import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";
import { slugify } from "@/lib/utils";

export const runtime = "nodejs";

type GenerateInput = {
  name: string;
  brand?: string;
  category?: string;
  shortDescription?: string;
};

type GeneratedContent = {
  metaTitle: string;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  limitations: string[];
  faq: { question: string; answer: string }[];
  metaDescription: string;
  keywords: string[];
  slug: string;
  shareText: string;
};

const SYSTEM_PROMPT = `Você é o redator do Achou Barato, um catálogo de afiliados da Shopee.
Escreva SEMPRE em português do Brasil, em tom persuasivo, direto e confiável — nunca copie
descrições de lojas. Responda apenas com um JSON válido, sem markdown, seguindo exatamente este formato:
{
  "metaTitle": string (até 60 caracteres, otimizado para SEO),
  "shortDescription": string (1 frase curta e chamativa),
  "fullDescription": string (2-3 parágrafos originais),
  "benefits": string[] (4 a 6 bullets),
  "limitations": string[] (1 a 3 pontos honestos de atenção),
  "faq": {"question": string, "answer": string}[] (3 perguntas frequentes),
  "metaDescription": string (até 155 caracteres),
  "keywords": string[] (5 a 8 palavras-chave),
  "shareText": string (frase curta para compartilhar em redes sociais)
}`;

export async function POST(req: NextRequest) {
  const input = (await req.json()) as GenerateInput;

  if (!input?.name) {
    return NextResponse.json({ error: "Informe ao menos o nome do produto." }, { status: 400 });
  }

  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    return NextResponse.json({
      ...fallbackContent(input),
      warning:
        "GROQ_API_KEY não configurada — gerando um rascunho de exemplo. Configure a variável de ambiente para usar a IA de verdade (a chave é gratuita em console.groq.com).",
    });
  }

  try {
    const groq = new Groq({ apiKey });
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `Produto: ${input.name}
Marca: ${input.brand || "não informada"}
Categoria: ${input.category || "não informada"}
Descrição original (se houver, não copie o texto, use só como contexto): ${input.shortDescription || "nenhuma"}`,
        },
      ],
    });

    const raw = completion.choices[0]?.message?.content ?? "{}";
    const cleaned = raw.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleaned);

    const result: GeneratedContent = {
      ...parsed,
      slug: slugify(input.name),
    };

    return NextResponse.json(result);
  } catch (err) {
    console.error("Erro ao gerar conteúdo com IA:", err);
    return NextResponse.json({
      ...fallbackContent(input),
      warning: "Não foi possível gerar com IA agora. Exibindo um rascunho de exemplo — tente novamente em instantes.",
    });
  }
}

function fallbackContent(input: GenerateInput): GeneratedContent {
  const name = input.name;
  return {
    metaTitle: `${name} — Oferta no Achou Barato`,
    shortDescription: `${name} com ótimo custo-benefício, direto da Shopee.`,
    fullDescription: `${name} é uma das opções mais procuradas da categoria ${input.category ?? "geral"} no Achou Barato. Selecionamos este produto pela relação entre qualidade e preço, pensando em quem busca praticidade no dia a dia sem abrir mão de um bom acabamento.\n\nAproveite a oferta atual e garanta o seu antes que o estoque acabe.`,
    benefits: [
      "Boa relação custo-benefício",
      "Alta procura entre compradores",
      "Entrega feita pela Shopee",
      "Fácil de usar no dia a dia",
    ],
    limitations: ["Estoque e preço podem variar conforme disponibilidade na loja"],
    faq: [
      {
        question: `${name} tem garantia?`,
        answer: "As condições de garantia e troca seguem a política da loja vendedora na Shopee.",
      },
      {
        question: "Qual o prazo de entrega?",
        answer: "O prazo é calculado pela Shopee no momento da compra, de acordo com o seu endereço.",
      },
      {
        question: "O link leva direto para a compra?",
        answer: "Sim, o botão de oferta leva direto para a página do produto na Shopee.",
      },
    ],
    metaDescription: `Confira ${name} com preço especial no Achou Barato. Oferta selecionada, direto da Shopee.`,
    keywords: [name.toLowerCase(), "achadinhos", "shopee", "oferta", "achou barato"],
    slug: slugify(name),
    shareText: `Olha que achadinho: ${name} 👀🛒`,
  };
}
