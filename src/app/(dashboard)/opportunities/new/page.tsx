import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getCurrentTenantContext } from "@/lib/auth/get-current-tenant-context";
import { createOpportunityAction } from "../actions";
import { OpportunityForm } from "../_components/opportunity-form";

type CompanyRow = {
  id: string;
  name: string;
};

type TenantMemberRow = {
  user_id: string;
};

type ProfileRow = {
  id: string;
  full_name: string | null;
  email: string | null;
};

type UserOption = {
  id: string;
  full_name: string | null;
  email: string | null;
};

export default async function NewOpportunityPage() {
  const supabase = await createClient();
  const membership = await getCurrentTenantContext();

  const [
    { data: companies, error: companiesError },
    { data: tenantMembers, error: tenantMembersError },
  ] = await Promise.all([
    supabase
      .from("companies")
      .select("id, name")
      .eq("tenant_id", membership.tenant_id)
      .order("name", { ascending: true }),

    supabase
      .from("tenant_members")
      .select("user_id")
      .eq("tenant_id", membership.tenant_id)
      .eq("status", "active"),
  ]);

  if (companiesError) {
    throw new Error(`Erro ao carregar empresas: ${companiesError.message}`);
  }

  if (tenantMembersError) {
    throw new Error(`Erro ao carregar membros do tenant: ${tenantMembersError.message}`);
  }

  const typedCompanies = (companies ?? []) as CompanyRow[];
  const typedTenantMembers = (tenantMembers ?? []) as TenantMemberRow[];

  const userIds = typedTenantMembers
    .map((item) => item.user_id)
    .filter(Boolean);

  let userOptions: UserOption[] = [];

  if (userIds.length > 0) {
    const { data: profiles, error: profilesError } = await supabase
      .from("profiles")
      .select("id, full_name, email")
      .in("id", userIds)
      .order("full_name", { ascending: true });

    if (profilesError) {
      throw new Error(`Erro ao carregar usuários: ${profilesError.message}`);
    }

    userOptions = ((profiles ?? []) as ProfileRow[]).map((profile) => ({
      id: profile.id,
      full_name: profile.full_name,
      email: profile.email,
    }));
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col gap-3">
        <Link
          href="/opportunities"
          className="inline-flex w-fit items-center text-sm font-medium text-slate-500 transition hover:text-slate-800"
        >
          ← Voltar para oportunidades
        </Link>

        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Nova oportunidade
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Cadastre uma nova licitação no tenant atual.
          </p>
        </div>
      </div>

      <OpportunityForm
        action={createOpportunityAction}
        companies={typedCompanies}
        users={userOptions}
        submitLabel="Salvar oportunidade"
      />
    </div>
  );
}