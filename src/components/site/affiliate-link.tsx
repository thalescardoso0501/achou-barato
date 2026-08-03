"use client";

import { ExternalLink } from "lucide-react";
import { getPublicSupabase } from "@/lib/supabase";

export function AffiliateLink({ productId, href }: { productId: string; href: string }) {
  function handleClick() {
    const client = getPublicSupabase();
    if (!client) return;
    client.rpc("increment_product_clicks", { product_id: productId }).then(({ error }) => {
      if (error) console.warn("Não foi possível registrar o clique:", error.message);
    });
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener"
      onClick={handleClick}
      className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-brand text-[15px] font-semibold text-white transition-colors hover:bg-brand-strong"
    >
      VER OFERTA NA SHOPEE <ExternalLink className="h-4 w-4" />
    </a>
  );
}
