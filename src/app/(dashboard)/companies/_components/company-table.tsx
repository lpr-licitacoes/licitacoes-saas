import Link from "next/link";
import { FilePenLine, Building2 } from "lucide-react";
import { CompanyStatusBadge } from "./company-status-badge";
import { CompanyDeleteButton } from "./company-delete-button";

type CompanyRow = {
  id: string;
  name: string;
  legal_name: string | null;
  document: string | null;
  email: string | null;
  phone: string | null;
  city: string | null;
  state: string | null;
  is_active: boolean;
  created_at: string | null;
};

type CompanyTableProps = {
  companies: CompanyRow[];
  hasFilters: boolean;
};

function formatDate(value: string | null) {
  if (!value) return "-";

  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
  }).format(new Date(value));
}

export function CompanyTable({ companies, hasFilters }: CompanyTableProps) {
  if (!companies.length) {
    return (
      <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
        <div className="rounded-2xl bg-slate-100 p-4">
          <Building2 className="h-7 w-7 text-slate-500" />
        </div>

        <h2 className="mt-4 text-lg font-semibold text-slate-900">
          {hasFilters ? "Nenhuma empresa encontrada" : "Ainda não há empresas cadastradas"}
        </h2>

        <p className="mt-2 max-w-md text-sm text-slate-600">
          {hasFilters
            ? "Tente ajustar os filtros para encontrar outra empresa."
            : "Cadastre a primeira empresa para começar a organizar seus clientes e oportunidades."}
        </p>

        {!hasFilters && (
          <Link
            href="/companies/new"
            className="mt-6 inline-flex items-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            Cadastrar empresa
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-left">
        <thead className="bg-slate-50">
          <tr className="text-xs uppercase tracking-wide text-slate-500">
            <th className="px-5 py-3 font-medium">Empresa</th>
            <th className="px-5 py-3 font-medium">Contato</th>
            <th className="px-5 py-3 font-medium">Local</th>
            <th className="px-5 py-3 font-medium">Status</th>
            <th className="px-5 py-3 font-medium">Cadastro</th>
            <th className="px-5 py-3 font-medium text-right">Ações</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-200">
          {companies.map((company) => (
            <tr key={company.id} className="align-top">
              <td className="px-5 py-4">
                <div className="space-y-1">
                  <p className="font-medium text-slate-900">{company.name}</p>

                  {company.legal_name ? (
                    <p className="text-sm text-slate-500">{company.legal_name}</p>
                  ) : null}

                  {company.document ? (
                    <p className="text-xs text-slate-400">Doc.: {company.document}</p>
                  ) : null}
                </div>
              </td>

              <td className="px-5 py-4">
                <div className="space-y-1 text-sm text-slate-600">
                  <p>{company.email || "-"}</p>
                  <p>{company.phone || "-"}</p>
                </div>
              </td>

              <td className="px-5 py-4">
                <p className="text-sm text-slate-600">
                  {[company.city, company.state].filter(Boolean).join(" / ") || "-"}
                </p>
              </td>

              <td className="px-5 py-4">
                <CompanyStatusBadge isActive={company.is_active} />
              </td>

              <td className="px-5 py-4 text-sm text-slate-600">
                {formatDate(company.created_at)}
              </td>

              <td className="px-5 py-4">
                <div className="flex justify-end gap-2">
                  <Link
                    href={`/companies/${company.id}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    <FilePenLine className="h-4 w-4" />
                    Editar
                  </Link>

                  <CompanyDeleteButton
                    companyId={company.id}
                    companyName={company.name}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}