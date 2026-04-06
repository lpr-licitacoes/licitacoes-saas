"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

function getString(formData: FormData, key: string) {
  const value = formData.get(key);
  if (typeof value !== "string") return null;

  const trimmed = value.trim();
  return trimmed.length ? trimmed : null;
}

function getBoolean(formData: FormData, key: string) {
  return formData.get(key) === "on";
}

function normalizeRole(role: string | null) {
  const allowed = ["admin", "member"];
  if (!role || !allowed.includes(role)) return "member";
  return role;
}

function normalizeStatus(isActive: boolean) {
  return isActive ? "active" : "inactive";
}

function mapRoleToGlobalRole(role: string) {
  return role === "admin" ? "admin" : "member";
}

async function getCurrentTenantContext() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: membership, error } = await supabase
    .from("tenant_members")
    .select("tenant_id, role, status")
    .eq("user_id", user.id)
    .single();

  if (error || !membership) {
    throw new Error("Tenant não encontrado para o usuário.");
  }

  return {
    userId: user.id,
    tenantId: membership.tenant_id,
    role: membership.role,
    status: membership.status,
  };
}

export async function createTenantUserAction(formData: FormData) {
  const admin = createAdminClient();
  const context = await getCurrentTenantContext();

  const fullName = getString(formData, "full_name");
  const email = getString(formData, "email");
  const password = getString(formData, "password");
  const role = normalizeRole(getString(formData, "role"));
  const isActive = getBoolean(formData, "is_active");
  const status = normalizeStatus(isActive);
  const globalRole = mapRoleToGlobalRole(role);

  if (!fullName) {
    throw new Error("Nome é obrigatório.");
  }

  if (!email) {
    throw new Error("E-mail é obrigatório.");
  }

  if (!password || password.length < 6) {
    throw new Error("A senha deve ter pelo menos 6 caracteres.");
  }

  const { data: createdUser, error: createUserError } =
    await admin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        full_name: fullName,
      },
    });

  if (createUserError || !createdUser.user) {
    if (createUserError?.message?.includes("already been registered")) {
      throw new Error("Já existe um usuário com esse e-mail.");
    }

    throw new Error(createUserError?.message || "Não foi possível criar o usuário.");
  }

  const userId = createdUser.user.id;

  const { error: profileError } = await admin.from("profiles").upsert(
    {
      id: userId,
      full_name: fullName,
      email,
      global_role: globalRole,
      is_active: isActive,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "id" }
  );

  if (profileError) {
    throw new Error(profileError.message);
  }

  const { error: membershipError } = await admin.from("tenant_members").insert({
    tenant_id: context.tenantId,
    user_id: userId,
    role,
    status,
  });

  if (membershipError) {
    throw new Error(membershipError.message);
  }

  revalidatePath("/users");
  redirect("/users");
}

export async function updateTenantUserAction(formData: FormData) {
  const admin = createAdminClient();
  const context = await getCurrentTenantContext();

  const userId = getString(formData, "user_id");
  const fullName = getString(formData, "full_name");
  const role = normalizeRole(getString(formData, "role"));
  const isActive = getBoolean(formData, "is_active");
  const status = normalizeStatus(isActive);
  const globalRole = mapRoleToGlobalRole(role);

  if (!userId) {
    throw new Error("Usuário inválido.");
  }

  if (!fullName) {
    throw new Error("Nome é obrigatório.");
  }

  const { error: profileError } = await admin
    .from("profiles")
    .update({
      full_name: fullName,
      global_role: globalRole,
      is_active: isActive,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId);

  if (profileError) {
    throw new Error(profileError.message);
  }

  const { error: membershipError } = await admin
    .from("tenant_members")
    .update({
      role,
      status,
      updated_at: new Date().toISOString(),
    })
    .eq("tenant_id", context.tenantId)
    .eq("user_id", userId);

  if (membershipError) {
    throw new Error(membershipError.message);
  }

  revalidatePath("/users");
  revalidatePath(`/users/${userId}`);
  redirect("/users");
}

export async function toggleTenantUserStatusAction(formData: FormData) {
  const admin = createAdminClient();
  const context = await getCurrentTenantContext();

  const userId = getString(formData, "user_id");
  const nextStatus = getString(formData, "next_status");

  if (!userId) {
    throw new Error("Usuário inválido.");
  }

  if (nextStatus !== "active" && nextStatus !== "inactive") {
    throw new Error("Status inválido.");
  }

  const isActive = nextStatus === "active";

  const { error: membershipError } = await admin
    .from("tenant_members")
    .update({
      status: nextStatus,
      updated_at: new Date().toISOString(),
    })
    .eq("tenant_id", context.tenantId)
    .eq("user_id", userId);

  if (membershipError) {
    throw new Error(membershipError.message);
  }

  const { error: profileError } = await admin
    .from("profiles")
    .update({
      is_active: isActive,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId);

  if (profileError) {
    throw new Error(profileError.message);
  }

  revalidatePath("/users");
  redirect("/users");
}