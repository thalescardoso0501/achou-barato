import { LoginForm } from "./login-form";
import { ShoppingBag } from "lucide-react";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center bg-sidebar px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white">
            <ShoppingBag className="h-5.5 w-5.5" />
          </div>
          <h1 className="text-lg font-semibold tracking-tight text-white">Achou Barato</h1>
          <p className="mt-1 text-[13px] text-sidebar-text">Painel administrativo</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#1a1c22] p-6">
          <LoginForm next={next ?? "/admin"} />
        </div>

        <p className="mt-6 text-center text-[12px] text-sidebar-text/60">
          Acesso restrito à equipe do Achou Barato.
        </p>
      </div>
    </div>
  );
}
