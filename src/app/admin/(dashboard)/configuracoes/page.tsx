import { AdminPage } from "@/components/admin/admin-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function ConfiguracoesPage() {
  return (
    <AdminPage title="Configurações" description="Informações gerais do site">
      <div className="max-w-2xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Identidade</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Nome do site</Label>
              <Input defaultValue="Achou Barato" />
            </div>
            <div>
              <Label>Slogan</Label>
              <Input defaultValue="Os melhores achadinhos da internet em um só lugar." />
            </div>
            <div>
              <Label>Descrição para SEO (meta description da home)</Label>
              <Textarea rows={3} defaultValue="Catálogo inteligente de achadinhos da Shopee com os melhores preços." />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Integrações</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>ID de afiliado padrão da Shopee</Label>
              <Input placeholder="Usado como sugestão ao importar novos produtos" />
            </div>
            <div>
              <Label>Chave da API de IA</Label>
              <Input placeholder="Configurada via variável de ambiente ANTHROPIC_API_KEY" disabled />
            </div>
          </CardContent>
        </Card>

        <Button variant="brand">Salvar alterações</Button>
      </div>
    </AdminPage>
  );
}
