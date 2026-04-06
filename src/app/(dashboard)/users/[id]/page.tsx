import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { updateTenantUserAction } from "../actions";
import { UserForm } from "../_components/user-form";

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
    throw new Error("Tenant não encontrado.");
  }

  return membership.tenant_id;
}

type UserEditPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function UserEditPage({ params }: UserEditPageProps) {
  const { id } = await params;
  const supabase = await createClient();
  const tenantId = await getCurrentTenantId();

  const { data: membership, error: membershipError } = await supabase
    .from("tenant_members")
    .select("user_id, role, status")
    .eq("tenant_id", tenantId)
    .eq("user_id", id)
    .single();

  if (membershipError || !membership) {
    notFound();
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id, full_name, email, is_active")
    .eq("id", id)
    .single();

  if (profileError || !profile) {
    notFound();
  }

  const values = {
    user_id: profile.id,
    full_name: profile.full_name,
    email: profile.email,
    role: membership.role,
    is_active: membership.status === "active",
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <Link
          href="/users"
          className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para usuários
        </Link>

        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Editar usuário
        </h1>

        <p className="mt-1 text-sm text-slate-600">
          Atualize nome, perfil e status do usuário.
        </p>
      </div>

      <UserForm
        action={updateTenantUserAction}
        values={values}
        submitLabel="Salvar alterações"
        submitPendingLabel="Salvando..."
      />
    </div>
  );
}