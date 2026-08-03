import { AdminTopbar } from "@/components/admin/topbar";
import { getSession, DEMO_ADMIN } from "@/lib/auth";

export async function AdminPage({
  title,
  description,
  actions,
  children,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const session = await getSession();

  return (
    <>
      <AdminTopbar
        title={title}
        description={description}
        actions={actions}
        adminName={session?.name ?? DEMO_ADMIN.name}
      />
      <div className="mx-auto w-full max-w-6xl px-6 py-6">{children}</div>
    </>
  );
}
