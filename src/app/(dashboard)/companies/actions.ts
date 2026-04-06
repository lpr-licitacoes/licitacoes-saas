"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function getString(formData: FormData, key: string) {
  const value = formData.get(key);
  if (typeof value !== "string") return null;

  const trimmed = value.trim();
  return trimmed.length ? trimmed : null;
}

function getBoolean(formData: FormData, key: string) {
  return formData.get(key) === "on";
}

async function getCurrentTenantId() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: membership, error } = await supabase
    .from("tenant_members")
    .select("tenant_id")
    .eq("user_id", user.id)
    .single();

  if (error || !membership) {
    throw new Error("Tenant não encontrado para o usuário.");
  }

  return membership.tenant_id;
}

export async function createCompanyAction(formData: FormData) {
  const supabase = await createClient();
  const tenantId = await getCurrentTenantId();

  const name = getString(formData, "name");
  const legal_name = getString(formData, "legal_name");
  const document_number = getString(formData, "document");
  const email = getString(formData, "email");
  const phone = getString(formData, "phone");
  const city = getString(formData, "city");
  const state = getString(formData, "state");
  const notes = getString(formData, "notes");
  const isActive = getBoolean(formData, "is_active");
  const status = isActive ? "active" : "inactive";

  if (!name) {
    throw new Error("Nome é obrigatório.");
  }

  const { error } = await supabase.from("companies").insert({
    tenant_id: tenantId,
    name,
    legal_name,
    document_number,
    email,
    phone,
    city,
    state,
    notes,
    status,
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/companies");
  redirect("/companies");
}

export async function updateCompanyAction(formData: FormData) {
  const supabase = await createClient();
  const tenantId = await getCurrentTenantId();

  const id = getString(formData, "id");
  const name = getString(formData, "name");
  const legal_name = getString(formData, "legal_name");
  const document_number = getString(formData, "document");
  const email = getString(formData, "email");
  const phone = getString(formData, "phone");
  const city = getString(formData, "city");
  const state = getString(formData, "state");
  const notes = getString(formData, "notes");
  const isActive = getBoolean(formData, "is_active");
  const status = isActive ? "active" : "inactive";

  if (!id) {
    throw new Error("Empresa inválida.");
  }

  if (!name) {
    throw new Error("Nome é obrigatório.");
  }

  const { error } = await supabase
    .from("companies")
    .update({
      name,
      legal_name,
      document_number,
      email,
      phone,
      city,
      state,
      notes,
      status,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .eq("tenant_id", tenantId);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/companies");
  revalidatePath(`/companies/${id}`);
  redirect("/companies");
}

export async function deleteCompanyAction(formData: FormData) {
  const supabase = await createClient();
  const tenantId = await getCurrentTenantId();

  const id = getString(formData, "id");

  if (!id) {
    throw new Error("Empresa inválida.");
  }

  const { error } = await supabase
    .from("companies")
    .delete()
    .eq("id", id)
    .eq("tenant_id", tenantId);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/companies");
  redirect("/companies");
}