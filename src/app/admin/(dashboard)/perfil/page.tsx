import { AdminPage } from "@/components/admin/admin-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { getSession, DEMO_ADMIN } from "@/lib/auth";

export default async function PerfilPage() {
  const session = await getSession();
  const name = session?.name ?? DEMO_ADMIN.name;
  const email = session?.email ?? DEMO_ADMIN.email;

  return (
    <AdminPage title="Perfil" description="Suas informações de acesso ao painel">
      <div className="max-w-lg space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Dados da conta</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Nome</Label>
              <Input defaultValue={name} />
            </div>
            <div>
              <Label>E-mail</Label>
              <Input defaultValue={email} type="email" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Alterar senha</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Nova senha</Label>
              <Input type="password" placeholder="••••••••" />
            </div>
            <div>
              <Label>Confirmar nova senha</Label>
              <Input type="password" placeholder="••••••••" />
            </div>
          </CardContent>
        </Card>

        <Button variant="brand">Salvar alterações</Button>
      </div>
    </AdminPage>
  );
}
