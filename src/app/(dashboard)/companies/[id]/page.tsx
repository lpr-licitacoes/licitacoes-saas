import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { updateCompanyAction } from "../actions";
import { CompanyForm } from "../_components/company-form";

type CompanyEditPageProps = {
  params: Promise<{
    id: string;
  }>;
  searchParams?: Promise<{
    error?: string;
  }>;
};

export default async function CompanyEditPage({
  params,
  searchParams,
}: CompanyEditPageProps) {
  const { id } = await params;
  const query = (await searchParams) ?? {};
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: company, error } = await supabase
    .from("companies")
    .select("id, name, legal_name, document_number, email, phone, city, state, notes, status")
    .eq("id", id)
    .single();

  if (error || !company) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-xl font-semibold text-slate-900">
          Empresa não encontrada
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          A empresa pode não existir ou não pertencer ao tenant atual.
        </p>

        <Link
          href="/companies"
          className="mt-6 inline-flex rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          Voltar para empresas
        </Link>
      </div>
    );
  }

  const formValues = {
    id: company.id,
    name: company.name,
    legal_name: company.legal_name,
    document: company.document_number,
    email: company.email,
    phone: company.phone,
    city: company.city,
    state: company.state,
    notes: company.notes,
    is_active: company.status === "active",
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <Link
          href="/companies"
          className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para empresas
        </Link>

        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Editar empresa
        </h1>

        <p className="mt-1 text-sm text-slate-600">
          Atualize os dados da empresa.
        </p>
      </div>

      <CompanyForm
        action={updateCompanyAction}
        values={formValues}
        error={query.error}
        submitLabel="Salvar alterações"
        submitPendingLabel="Salvando..."
        companyId={company.id}
      />
    </div>
  );
}