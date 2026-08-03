"use client";

import { useEffect, useRef } from "react";
import { getPublicSupabase } from "@/lib/supabase";

export function ViewTracker({ productId }: { productId: string }) {
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;

    const client = getPublicSupabase();
    if (!client) return;

    client.rpc("increment_product_views", { product_id: productId }).then(({ error }) => {
      if (error) console.warn("Não foi possível registrar a visualização:", error.message);
    });
  }, [productId]);

  return null;
}
