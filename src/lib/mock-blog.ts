export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string[];
  categoryLabel: string;
  coverImage: string;
  publishedAt: string;
  readingTime: string;
};

function img(seed: string) {
  return `https://picsum.photos/seed/${seed}/900/500`;
}

export const blogPosts: BlogPost[] = [
  {
    id: "b1",
    title: "5 achadinhos de beleza que estão bombando na Shopee este mês",
    slug: "achadinhos-beleza-bombando-shopee",
    excerpt: "Separamos os itens de beleza mais vendidos e bem avaliados para você garantir antes que acabe o estoque.",
    content: [
      "A categoria de beleza é uma das mais movimentadas do catálogo, e alguns itens se destacam pela combinação de preço baixo e avaliações consistentes.",
      "Tônicos capilares, kits de skincare e acessórios de maquiagem lideram as buscas — principalmente quando vêm com bom volume de avaliações e vendas recorrentes.",
      "Antes de comprar, vale sempre conferir a nota média, o número de avaliações e se o vendedor tem histórico de entregas dentro do prazo.",
    ],
    categoryLabel: "Achadinhos",
    coverImage: img("blog-beleza"),
    publishedAt: "2026-07-20",
    readingTime: "4 min",
  },
  {
    id: "b2",
    title: "Como organizar a cozinha gastando pouco: guia completo",
    slug: "como-organizar-cozinha-gastando-pouco",
    excerpt: "Potes, organizadores giratórios e outras soluções baratas para deixar sua cozinha mais funcional.",
    content: [
      "Organizar a cozinha não precisa custar caro. Pequenos organizadores resolvem grande parte dos problemas de espaço em armários e bancadas.",
      "Porta-temperos giratórios, potes empilháveis e divisórias de gaveta são os itens que mais aparecem em buscas de organização doméstica.",
      "Uma dica é medir o espaço disponível antes de comprar, para garantir que o organizador realmente resolva o problema e não vire mais um item parado.",
    ],
    categoryLabel: "Guias",
    coverImage: img("blog-cozinha"),
    publishedAt: "2026-07-10",
    readingTime: "6 min",
  },
  {
    id: "b3",
    title: "Carregador portátil: o que considerar antes de comprar",
    slug: "carregador-portatil-o-que-considerar",
    excerpt: "Capacidade, compatibilidade e velocidade de carregamento — o que realmente importa na hora de escolher.",
    content: [
      "Nem todo carregador portátil é igual. Capacidade em mAh, potência de saída e compatibilidade com carregamento sem fio fazem toda diferença no dia a dia.",
      "Modelos com carregamento magnético (tipo MagSafe) são práticos para quem usa o celular andando, mas costumam ter capacidade menor que os modelos tradicionais.",
      "Para quem viaja bastante, vale priorizar modelos com mais de 10.000 mAh, mesmo que isso signifique um pouco mais de peso.",
    ],
    categoryLabel: "Tecnologia",
    coverImage: img("blog-tech"),
    publishedAt: "2026-06-28",
    readingTime: "5 min",
  },
];

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
