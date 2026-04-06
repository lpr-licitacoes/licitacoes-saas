"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getCurrentTenantContext } from "@/lib/auth/get-current-tenant-context";

function getString(formData: FormData, key: string) {
  const value = formData.get(key);
  if (typeof value !== "string") return "";
  return value.trim();
}

function getNullableString(formData: FormData, key: string) {
  const value = getString(formData, key);
  return value === "" ? null : value;
}

function getNullableNumber(formData: FormData, key: string) {
  const raw = getString(formData, key);
  if (raw === "") return null;

  const normalized = raw.replace(/\./g, "").replace(",", ".");
  const num = Number(normalized);

  if (Number.isNaN(num)) return null;
  return num;
}

function getNullableInteger(formData: FormData, key: string) {
  const raw = getString(formData, key);
  if (raw === "") return null;

  const num = Number(raw);
  if (Number.isNaN(num)) return null;

  return Math.trunc(num);
}

function getNullableDateTime(formData: FormData, key: string) {
  const raw = getString(formData, key);
  return raw === "" ? null : raw;
}

function normalizeStatus(status: string) {
  const allowed = [
    "mapped",
    "analyzing",
    "viable",
    "proposal",
    "submitted",
    "won",
    "lost",
  ];

  return allowed.includes(status) ? status : "mapped";
}

async function validateCompanyBelongsToTenant(
  companyId: string | null,
  tenantId: string
) {
  if (!companyId) return null;

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("companies")
    .select("id")
    .eq("id", companyId)
    .eq("tenant_id", tenantId)
    .single();

  if (error || !data) {
    throw new Error("Empresa inválida para este tenant.");
  }

  return companyId;
}

async function validateOwnerBelongsToTenant(
  ownerUserId: string | null,
  tenantId: string
) {
  if (!ownerUserId) return null;

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("tenant_members")
    .select("user_id")
    .eq("tenant_id", tenantId)
    .eq("user_id", ownerUserId)
    .eq("status", "active")
    .single();

  if (error || !data) {
    throw new Error("Responsável inválido para este tenant.");
  }

  return ownerUserId;
}

export async function createOpportunityAction(formData: FormData) {
  const supabase = await createClient();
  const membership = await getCurrentTenantContext();

  const title = getString(formData, "title");
  if (!title) {
    throw new Error("Título é obrigatório.");
  }

  const companyId = await validateCompanyBelongsToTenant(
    getNullableString(formData, "company_id"),
    membership.tenant_id
  );

  const ownerUserId = await validateOwnerBelongsToTenant(
    getNullableString(formData, "owner_user_id"),
    membership.tenant_id
  );

  const payload = {
    tenant_id: membership.tenant_id,
    company_id: companyId,
    owner_user_id: ownerUserId,
    title,
    agency: getNullableString(formData, "agency"),
    portal: getNullableString(formData, "portal"),
    modality: getNullableString(formData, "modality"),
    process_number: getNullableString(formData, "process_number"),
    object_description: getNullableString(formData, "object_description"),
    estimated_value: getNullableNumber(formData, "estimated_value"),
    proposal_value: getNullableNumber(formData, "proposal_value"),
    bid_opening_at: getNullableDateTime(formData, "bid_opening_at"),
    edital_url: getNullableString(formData, "edital_url"),
    status: normalizeStatus(getString(formData, "status") || "mapped"),
    adherence_score: getNullableInteger(formData, "adherence_score"),
    notes: getNullableString(formData, "notes"),
  };

  const { error } = await supabase.from("opportunities").insert(payload);

  if (error) {
    throw new Error(`Erro ao criar oportunidade: ${error.message}`);
  }

  revalidatePath("/opportunities");
  redirect("/opportunities");
}

export async function updateOpportunityAction(
  opportunityId: string,
  formData: FormData
) {
  const supabase = await createClient();
  const membership = await getCurrentTenantContext();

  const title = getString(formData, "title");
  if (!title) {
    throw new Error("Título é obrigatório.");
  }

  const { data: existingOpportunity, error: existingOpportunityError } =
    await supabase
      .from("opportunities")
      .select("id")
      .eq("id", opportunityId)
      .eq("tenant_id", membership.tenant_id)
      .single();

  if (existingOpportunityError || !existingOpportunity) {
    throw new Error("Oportunidade não encontrada.");
  }

  const companyId = await validateCompanyBelongsToTenant(
    getNullableString(formData, "company_id"),
    membership.tenant_id
  );

  const ownerUserId = await validateOwnerBelongsToTenant(
    getNullableString(formData, "owner_user_id"),
    membership.tenant_id
  );

  const payload = {
    company_id: companyId,
    owner_user_id: ownerUserId,
    title,
    agency: getNullableString(formData, "agency"),
    portal: getNullableString(formData, "portal"),
    modality: getNullableString(formData, "modality"),
    process_number: getNullableString(formData, "process_number"),
    object_description: getNullableString(formData, "object_description"),
    estimated_value: getNullableNumber(formData, "estimated_value"),
    proposal_value: getNullableNumber(formData, "proposal_value"),
    bid_opening_at: getNullableDateTime(formData, "bid_opening_at"),
    edital_url: getNullableString(formData, "edital_url"),
    status: normalizeStatus(getString(formData, "status") || "mapped"),
    adherence_score: getNullableInteger(formData, "adherence_score"),
    notes: getNullableString(formData, "notes"),
  };

  const { error } = await supabase
    .from("opportunities")
    .update(payload)
    .eq("id", opportunityId)
    .eq("tenant_id", membership.tenant_id);

  if (error) {
    throw new Error(`Erro ao atualizar oportunidade: ${error.message}`);
  }

  revalidatePath("/opportunities");
  revalidatePath(`/opportunities/${opportunityId}`);
  redirect("/opportunities");
}

export async function deleteOpportunityAction(opportunityId: string) {
  const supabase = await createClient();
  const membership = await getCurrentTenantContext();

  const { error } = await supabase
    .from("opportunities")
    .delete()
    .eq("id", opportunityId)
    .eq("tenant_id", membership.tenant_id);

  if (error) {
    throw new Error(`Erro ao excluir oportunidade: ${error.message}`);
  }

  revalidatePath("/opportunities");
  redirect("/opportunities");
}