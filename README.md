# Achou Barato

Catálogo inteligente de produtos da Shopee para marketing de afiliados. O projeto tem duas metades: o **site público** (loja/catálogo) e o **painel administrativo**, ambos rodando na mesma aplicação Next.js.

## 🚀 Setup rápido (pra abrir no VS Code)

```bash
npm install
cp .env.example .env
npm run dev
```

Isso já sobe o site em `http://localhost:3000` **lendo dados reais do Supabase** (a URL e a anon key já vêm preenchidas no `.env.example` — não precisa criar nada). Categorias, produtos, blog: tudo já é banco de dados de verdade, não mock.

**Um único passo manual falta** pra tudo funcionar 100% (inclusive salvar/editar/excluir produtos e categorias pelo painel admin):

1. Abra [supabase.com/dashboard](https://supabase.com/dashboard) → projeto **achou-barato** → *Project Settings* → *API*
2. Copie a chave **`service_role`** (é secreta, fica escondida por padrão — clique em "Reveal")
3. Cole no `.env`, na linha `SUPABASE_SERVICE_ROLE_KEY=""`
4. Reinicie o `npm run dev`

Sem esse passo, o site e a **leitura** do admin já funcionam normalmente com dados reais — só a **escrita** do admin (criar/editar/excluir) fica bloqueada com um aviso na tela pedindo essa chave, em vez de falhar silenciosamente.

Login do admin: `admin@achoubarato.com.br` / `achoubarato123` (em `http://localhost:3000/admin`).

---

## Banco de dados (Supabase — já conectado)

O projeto está conectado a um banco Supabase real chamado **achou-barato** (região `us-east-1`), com o schema completo aplicado e populado com os 14 produtos, 11 categorias e 3 posts de blog do briefing, além de 1 usuário admin.

- **Schema**: `prisma/schema.prisma` continua servindo como documentação do modelo de dados (é o que foi usado para desenhar as tabelas), mas **não é usado em runtime** — as migrations foram aplicadas diretamente no Supabase via SQL, e o app lê/escreve através do `@supabase/supabase-js`. Isso porque o cliente Prisma precisa baixar um binário de engine (`binaries.prisma.sh`) que nem sempre está liberado em ambientes com rede restrita; `supabase-js` é uma lib pura em JS e evita essa dependência — funciona igual em qualquer lugar.
- **RLS (Row Level Security)**: habilitado em todas as tabelas. `Category`, `Product` (só status `PUBLICADO`), `BlogPost` (só `PUBLICADO`) e `Banner` (só `active`) têm leitura pública liberada para a anon key — é assim que o site público lê os dados com segurança. `Admin` e `Setting` não têm nenhuma política pública: só são acessíveis através da service role key, usada apenas no painel admin (server-side).
- **Leitura**: `src/lib/data/{products,categories,blog}.ts`. Cada função consulta o Supabase e, se a conexão falhar ou as variáveis de ambiente não estiverem configuradas, cai automaticamente para os dados mock em `src/lib/mock-data.ts`/`mock-blog.ts` — o app nunca quebra.
- **Escrita**: `src/app/api/admin/produtos/**` e `src/app/api/admin/categorias/**`. Essas rotas exigem sessão de admin válida e a `SUPABASE_SERVICE_ROLE_KEY`; sem a chave, respondem com um erro 503 claro (que já aparece na tela do formulário) em vez de fingir que salvou.

**Importante — eu não consegui testar a conexão ao vivo**: meu ambiente de desenvolvimento não tem acesso de rede a `*.supabase.co`, então validei tudo até onde deu (schema aplicado com sucesso, dados semeados, contagem conferida via SQL, build limpo, e confirmei que o código tenta mesmo a chamada real ao Supabase quando as chaves estão presentes — só não consigo ver a resposta porque meu sandbox bloqueia esse domínio). Teste no seu VS Code com `npm run dev` — se algo não bater, me manda o erro que eu ajusto.

### Variáveis de ambiente do Supabase

Copie do `.env.example`:
- `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` — já preenchidas com os valores reais do projeto, seguras para expor (a anon key só enxerga o que o RLS permite).
- `SUPABASE_SERVICE_ROLE_KEY` — **você precisa pegar essa** no Supabase Dashboard → Project Settings → API → `service_role`. Ela é secreta (nunca exponha no navegador) e é o que permite o painel admin ver rascunhos/ocultos e gravar produtos de verdade. Sem ela, o admin lê dados de exemplo e bloqueia a escrita com um aviso.



## Site público

- **Home** (`/`): hero com busca, grid de categorias, seções "Achadinhos do dia", "Mais vendidos", "Produtos em destaque", "Novidades", "Produtos virais", benefícios do site e FAQ.
- **Página de produto** (`/produto/[slug]`): galeria com thumbnails, preço, descrição, benefícios, especificações, FAQ, produtos relacionados, breadcrumb, botão grande "VER OFERTA NA SHOPEE" (abre o link de afiliado em nova aba com `rel="nofollow sponsored"`), dados estruturados JSON-LD (`schema.org/Product`) e `generateMetadata` para SEO/Open Graph.
- **Categoria** (`/categoria/[slug]`): grid de produtos com ordenação (relevância, menor/maior preço, mais vendidos, novidades).
- **Busca** (`/busca?q=...`): busca instantânea por nome, marca e tags.
- **Blog** (`/blog` e `/blog/[slug]`): listagem e post individual (com 3 posts de exemplo).
- **SEO técnico**: `sitemap.xml` e `robots.txt` gerados dinamicamente (`src/app/sitemap.ts` e `src/app/robots.ts`), URLs amigáveis, canonical tags, Open Graph e Twitter Cards em todas as páginas de produto/blog.

## Painel administrativo

- **Autenticação**: sessão em cookie assinado (JWT via `jose`), middleware (`src/proxy.ts`) protegendo todas as rotas `/admin/*`. O site público não passa por essa proteção.
- **Dashboard** (`/admin`): estatísticas do catálogo, últimos produtos, mais visualizados.
- **Produtos** (`/admin/produtos`): listagem com busca e filtros por status/categoria.
- **Cadastro/edição de produto** (`/admin/produtos/novo` e `/admin/produtos/[id]/editar`): formulário completo (nome, slug, categoria, preços, links, galeria, descrições, benefícios, especificações, FAQ, tags, SEO, status), com botão **"Gerar com IA"**.
- **Importador** (`/admin/importador`): fluxo em 3 etapas (Link → Extração → Revisão). Tenta ler metadados públicos (Open Graph) do link da Shopee via `/api/admin/importar` e cai para preenchimento manual no que não conseguir.
- **Categorias, Blog, Banners, Configurações, Perfil**: páginas criadas (Categorias já é funcional com dados mock; Blog/Banners como empty state pronto para receber o CRUD).

## Dados

Este scaffold usa **dados mock** em `src/lib/mock-data.ts` (os 14 produtos e as 11 categorias do briefing) para que todas as telas funcionem imediatamente, sem precisar de banco configurado. O schema do banco real já está pronto em `prisma/schema.prisma` (Postgres) — o próximo passo é rodar `npx prisma migrate dev` com um `DATABASE_URL` válido e trocar as leituras de `mock-data.ts` por chamadas Prisma dentro das rotas/actions.

## Limitações importantes (leia antes de usar em produção)

1. **Importador**: a Shopee carrega grande parte do conteúdo via JavaScript e tem proteção anti-bot, então a leitura automática de metadados (`/api/admin/importar`) é "melhor esforço" — funciona para alguns links, falha para outros. Quando falha, os campos ficam disponíveis para preenchimento manual, exatamente como pedido no briefing.
2. **Gerar com IA**: a rota `/api/admin/gerar-ia` chama a API da **Groq** de verdade (modelo `llama-3.3-70b-versatile`) — basta definir `GROQ_API_KEY` no `.env` (é grátis: pegue em [console.groq.com](https://console.groq.com) → API Keys, sem cartão de crédito). Sem a chave, ela devolve um rascunho de exemplo para não travar o fluxo.
3. **Leitura e escrita já conectadas ao Supabase**: o site público inteiro e o painel admin leem dados reais do banco. A escrita também: criar/editar produto (formulário do admin), excluir produto (botão na listagem) e criar/excluir categoria já chamam rotas de API reais (`/api/admin/produtos`, `/api/admin/categorias`) que gravam no Supabase usando a service role key. **Sem a `SUPABASE_SERVICE_ROLE_KEY` configurada, essas ações mostram um aviso claro na tela pedindo pra configurar a chave** — nada falha silenciosamente.
4. **Upload de imagem**: a galeria de produto agora tem upload de arquivo de verdade (JPG/PNG/WEBP/GIF/AVIF, até 5MB), salvo no bucket `product-images` do Supabase Storage — não precisa mais colar URL manualmente. Exige a mesma `SUPABASE_SERVICE_ROLE_KEY`.
5. **Painel admin no mobile**: a barra lateral agora vira um menu-gaveta (com botão de hambúrguer) em telas pequenas, e as tabelas rolam horizontalmente em vez de espremer o conteúdo.
6. **Visualizações e cliques de verdade**: a página de produto registra uma visualização (uma vez, ao carregar de verdade — não conta pré-carregamento de link) e o botão "Ver oferta" registra um clique, ambos direto no Supabase via duas funções SQL (`increment_product_views`/`increment_product_clicks`) chamadas pela anon key — não depende da service role key. O admin mostra os números reais no dashboard e na listagem de produtos (incluindo taxa de conversão cliques/visualizações).

## Próximos passos sugeridos

1. Pegar a `SUPABASE_SERVICE_ROLE_KEY` no dashboard do Supabase e colocar no `.env` — é o único passo manual que falta pra tudo (leitura, escrita e upload de imagem) funcionar 100% com dados reais.
2. CRUD completo de Blog e Banners no painel (hoje são empty states, mas as tabelas, as políticas de RLS e o padrão de rota de API já existem — é replicar o que foi feito para Produtos/Categorias).
3. Migrar o login do admin para consultar a tabela `Admin` do Supabase (já semeada com um usuário e senha com hash bcrypt) em vez das variáveis de ambiente `ADMIN_EMAIL`/`ADMIN_PASSWORD`.
