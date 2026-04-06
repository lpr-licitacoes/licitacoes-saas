import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getCurrentTenantContext } from "@/lib/auth/get-current-tenant-context";

function formatCurrency(value?: number | null) {
  if (value == null) return "-";

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

function formatDateTime(value?: string | null) {
  if (!value) return "-";

  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(value));
}

function getStatusLabel(status?: string | null) {
  switch (status) {
    case "mapped":
      return "Mapeada";
    case "analyzing":
      return "Analisando";
    case "viable":
      return "Viável";
    case "proposal":
      return "Em proposta";
    case "submitted":
      return "Enviada";
    case "won":
      return "Ganha";
    case "lost":
      return "Perdida";
    default:
      return status || "-";
  }
}

function getStatusClasses(status?: string | null) {
  switch (status) {
    case "mapped":
      return "bg-slate-100 text-slate-700";
    case "analyzing":
      return "bg-amber-100 text-amber-700";
    case "viable":
      return "bg-blue-100 text-blue-700";
    case "proposal":
      return "bg-violet-100 text-violet-700";
    case "submitted":
      return "bg-cyan-100 text-cyan-700";
    case "won":
      return "bg-emerald-100 text-emerald-700";
    case "lost":
      return "bg-rose-100 text-rose-700";
    default:
      return "bg-slate-100 text-slate-700";
  }
}

export default async function OpportunitiesPage() {
  const supabase = await createClient();
  const membership = await getCurrentTenantContext();

  const { data: opportunities, error } = await supabase
    .from("opportunities")
    .select(`
      id,
      title,
      agency,
      portal,
      modality,
      process_number,
      estimated_value,
      proposal_value,
      bid_opening_at,
      status,
      adherence_score,
      company:companies (
        id,
        name
      ),
      owner:profiles (
        id,
        full_name,
        email
      )
    `)
    .eq("tenant_id", membership.tenant_id)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Erro ao listar oportunidades: ${error.message}`);
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Oportunidades
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Gerencie as licitações e oportunidades do tenant atual.
          </p>
        </div>

        <Link
          href="/opportunities/new"
          className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Nova oportunidade
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {opportunities?.length ?? 0}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Em análise</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {opportunities?.filter((item) => item.status === "analyzing")
              .length ?? 0}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Em proposta</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {opportunities?.filter((item) => item.status === "proposal")
              .length ?? 0}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Ganhas</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {opportunities?.filter((item) => item.status === "won").length ?? 0}
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50">
              <tr className="border-b border-slate-200 text-left">
                <th className="px-4 py-3 font-medium text-slate-600">Título</th>
                <th className="px-4 py-3 font-medium text-slate-600">Empresa</th>
                <th className="px-4 py-3 font-medium text-slate-600">Órgão</th>
                <th className="px-4 py-3 font-medium text-slate-600">Status</th>
                <th className="px-4 py-3 font-medium text-slate-600">Abertura</th>
                <th className="px-4 py-3 font-medium text-slate-600">Valor estimado</th>
                <th className="px-4 py-3 font-medium text-slate-600">Responsável</th>
                <th className="px-4 py-3 font-medium text-slate-600"></th>
              </tr>
            </thead>

            <tbody>
              {opportunities?.length ? (
                opportunities.map((opportunity) => {
                  const company = Array.isArray(opportunity.company)
                    ? opportunity.company[0]
                    : opportunity.company;

                  const owner = Array.isArray(opportunity.owner)
                    ? opportunity.owner[0]
                    : opportunity.owner;

                  return (
                    <tr
                      key={opportunity.id}
                      className="border-b border-slate-100 last:border-b-0"
                    >
                      <td className="px-4 py-4 align-top">
                        <div className="font-medium text-slate-900">
                          {opportunity.title}
                        </div>
                        <div className="mt-1 text-xs text-slate-500">
                          {opportunity.modality || "-"}
                          {opportunity.process_number
                            ? ` • ${opportunity.process_number}`
                            : ""}
                        </div>
                      </td>

                      <td className="px-4 py-4 align-top text-slate-700">
                        {company?.name || "-"}
                      </td>

                      <td className="px-4 py-4 align-top text-slate-700">
                        {opportunity.agency || "-"}
                      </td>

                      <td className="px-4 py-4 align-top">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusClasses(
                            opportunity.status
                          )}`}
                        >
                          {getStatusLabel(opportunity.status)}
                        </span>
                      </td>

                      <td className="px-4 py-4 align-top text-slate-700">
                        {formatDateTime(opportunity.bid_opening_at)}
                      </td>

                      <td className="px-4 py-4 align-top text-slate-700">
                        {formatCurrency(opportunity.estimated_value)}
                      </td>

                      <td className="px-4 py-4 align-top text-slate-700">
                        {owner?.full_name || owner?.email || "-"}
                      </td>

                      <td className="px-4 py-4 align-top text-right">
                        <Link
                          href={`/opportunities/${opportunity.id}`}
                          className="inline-flex items-center rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                        >
                          Editar
                        </Link>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-10 text-center text-sm text-slate-500"
                  >
                    Nenhuma oportunidade cadastrada ainda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}