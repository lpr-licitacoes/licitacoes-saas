import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { createCompanyAction } from "../actions";
import { CompanyForm } from "../_components/company-form";

type NewCompanyPageProps = {
  searchParams?: Promise<{
    error?: string;
  }>;
};

export default async function NewCompanyPage({ searchParams }: NewCompanyPageProps) {
  const params = (await searchParams) ?? {};

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <Link
            href="/companies"
            className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para empresas
          </Link>

          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Nova empresa
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Cadastre uma nova empresa no tenant atual.
          </p>
        </div>
      </div>

      <CompanyForm
        action={createCompanyAction}
        submitLabel="Salvar empresa"
        submitPendingLabel="Salvando..."
        error={params.error}
      />
    </div>
  );
}