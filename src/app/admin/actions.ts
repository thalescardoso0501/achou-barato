"use server";

import { redirect } from "next/navigation";
import { createSession, destroySession, DEMO_ADMIN } from "@/lib/auth";

export async function loginAction(_prevState: { error?: string } | undefined, formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "/admin");

  if (email !== DEMO_ADMIN.email.toLowerCase() || password !== DEMO_ADMIN.password) {
    return { error: "E-mail ou senha incorretos." };
  }

  await createSession({ email: DEMO_ADMIN.email, name: DEMO_ADMIN.name });
  redirect(next || "/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}
