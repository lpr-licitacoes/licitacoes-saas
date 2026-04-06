import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getCurrentTenantContext } from "@/lib/auth/get-current-tenant-context";
import { OpportunityForm } from "../_components/opportunity-form";
import { updateOpportunityAction } from "../actions";
import { DeleteOpportunityButton } from "../_components/delete-opportunity-button";

type OpportunityPageProps = {
  params: Promise<{
    id: string;
  }>;
};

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

type OpportunityRow = {
  id: string;
  company_id: string | null;
  owner_user_id: string | null;
  title: string | null;
  agency: string | null;
  portal: string | null;
  modality: string | null;
  process_number: string | null;
  object_description: string | null;
  estimated_value: number | null;
  proposal_value: number | null;
  bid_opening_at: string | null;
  edital_url: string | null;
  status: string | null;
  adherence_score: number | null;
  notes: string | null;
};

export default async function OpportunityDetailsPage({
  params,
}: OpportunityPageProps) {
  const { id } = await params;

  const supabase = await createClient();
  const membership = await getCurrentTenantContext();

  const [
    { data: opportunity, error: opportunityError },
    { data: companies, error: companiesError },
    { data: tenantMembers, error: tenantMembersError },
  ] = await Promise.all([
    supabase
      .from("opportunities")
      .select("*")
      .eq("id", id)
      .eq("tenant_id", membership.tenant_id)
      .single(),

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

  if (opportunityError || !opportunity) {
    throw new Error("Oportunidade não encontrada.");
  }

  if (companiesError) {
    throw new Error(`Erro ao carregar empresas: ${companiesError.message}`);
  }

  if (tenantMembersError) {
    throw new Error(`Erro ao carregar membros do tenant: ${tenantMembersError.message}`);
  }

  const typedOpportunity = opportunity as OpportunityRow;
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

  const updateAction = updateOpportunityAction.bind(null, id);

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="space-y-3">
          <Link
            href="/opportunities"
            className="inline-flex w-fit items-center text-sm font-medium text-slate-500 transition hover:text-slate-800"
          >
            ← Voltar para oportunidades
          </Link>

          <div>
            <h1 className="text-2xl font-semibold text-slate-900">
              Editar oportunidade
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Atualize os dados da oportunidade selecionada.
            </p>
          </div>
        </div>

        <DeleteOpportunityButton opportunityId={id} />
      </div>

      <OpportunityForm
        action={updateAction}
        companies={typedCompanies}
        users={userOptions}
        values={typedOpportunity}
        submitLabel="Salvar alterações"
      />
    </div>
  );
}