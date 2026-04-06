import { createClient } from "@/lib/supabase/server";

export type CurrentTenantContext = {
  tenant_id: string;
  role: "admin" | "member";
  status: "active" | "inactive";
};

export async function getCurrentTenantContext(): Promise<CurrentTenantContext> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Usuário não autenticado.");
  }

  const { data: membership, error } = await supabase
    .from("tenant_members")
    .select("tenant_id, role, status")
    .eq("user_id", user.id)
    .eq("status", "active")
    .single();

  if (error || !membership) {
    throw new Error("Tenant ativo do usuário não encontrado.");
  }

  return membership as CurrentTenantContext;
}