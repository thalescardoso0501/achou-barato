"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/admin/actions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

export function LoginForm({ next }: { next: string }) {
  const [state, formAction, pending] = useActionState(loginAction, undefined);

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="next" value={next} />

      <div>
        <Label className="text-sidebar-text">E-mail</Label>
        <Input
          name="email"
          type="email"
          required
          placeholder="admin@achoubarato.com.br"
          defaultValue="admin@achoubarato.com.br"
          className="border-white/10 bg-[#14161a] text-white placeholder:text-sidebar-text/50 focus:border-brand"
        />
      </div>

      <div>
        <Label className="text-sidebar-text">Senha</Label>
        <Input
          name="password"
          type="password"
          required
          placeholder="••••••••"
          className="border-white/10 bg-[#14161a] text-white placeholder:text-sidebar-text/50 focus:border-brand"
        />
      </div>

      {state?.error && (
        <div className="flex items-center gap-2 rounded-lg bg-red-soft px-3 py-2 text-[13px] text-red">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {state.error}
        </div>
      )}

      <Button type="submit" variant="brand" className="w-full" loading={pending}>
        Entrar
      </Button>

      <p className="pt-1 text-center text-[11px] text-sidebar-text/50">
        Demo: admin@achoubarato.com.br / achoubarato123
      </p>
    </form>
  );
}
