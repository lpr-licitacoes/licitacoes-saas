import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function getSessionUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user;
}

export async function requireUser() {
  const user = await getSessionUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

export async function getCurrentProfile() {
  const user = await requireUser();
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) {
    throw new Error(`Erro ao carregar profile: ${error.message}`);
  }

  return data;
}

export async function getCurrentMembership() {
  const user = await requireUser();
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("tenant_members")
    .select(
      `
  id,
  tenant_id,
  user_id,
  role,
  status,
  created_at,
  updated_at,
  tenants (
    id,
    name,
    slug
  )
`,
    )
    .eq("user_id", user.id)
    .eq("status", "active")
    .limit(1)
    .maybeSingle();

  if (error) {
    throw new Error(`Erro ao carregar vínculo do tenant: ${error.message}`);
  }

  return data;
}
