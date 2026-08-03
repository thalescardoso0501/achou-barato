import type { Metadata } from "next";
import "./globals.css";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://achoubarato.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Achou Barato — Os melhores achadinhos da internet em um só lugar",
    template: "%s",
  },
  description:
    "Catálogo inteligente de achadinhos da Shopee. Compare preços, veja avaliações reais e compre com segurança.",
  openGraph: {
    siteName: "Achou Barato",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-canvas text-ink-900">{children}</body>
    </html>
  );
}
