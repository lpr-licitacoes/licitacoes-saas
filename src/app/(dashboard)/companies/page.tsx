import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getCurrentMembership } from "@/lib/auth";
import type { Company } from "@/types/database";
import { createCompanyAction, deleteCompanyAction } from "./actions";
import DeleteCompanyButton from "@/components/companies/delete-company-button";

export default async function CompaniesPage() {
  const membership = await getCurrentMembership();

  if (!membership?.tenant_id) {
    throw new Error("Usuário sem tenant ativo.");
  }

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("companies")
    .select("*")
    .eq("tenant_id", membership.tenant_id)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Erro ao carregar empresas: ${error.message}`);
  }

  const companies = (data ?? []) as Company[];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Empresas</h1>
        <p className="mt-1 text-sm text-slate-600">
          Cadastre e gerencie as empresas do tenant atual.
        </p>
      </div>

      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Nova empresa</h2>

        <form
          action={createCompanyAction}
          className="mt-6 grid gap-4 md:grid-cols-2"
        >
          <div className="md:col-span-2">
            <label
              htmlFor="name"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Nome
            </label>
            <input
              id="name"
              name="name"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-500"
              placeholder="Nome da empresa"
              required
            />
          </div>

          <div>
            <label
              htmlFor="legal_name"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Razão social
            </label>
            <input
              id="legal_name"
              name="legal_name"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-500"
              placeholder="Razão social"
            />
          </div>

          <div>
            <label
              htmlFor="document_number"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              CNPJ / Documento
            </label>
            <input
              id="document_number"
              name="document_number"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-500"
              placeholder="00.000.000/0000-00"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              E-mail
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-500"
              placeholder="empresa@dominio.com"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Telefone
            </label>
            <input
              id="phone"
              name="phone"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-500"
              placeholder="(00) 00000-0000"
            />
          </div>

          <div>
            <label
              htmlFor="city"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Cidade
            </label>
            <input
              id="city"
              name="city"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-500"
              placeholder="Cidade"
            />
          </div>

          <div>
            <label
              htmlFor="state"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Estado
            </label>
            <input
              id="state"
              name="state"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-500"
              placeholder="UF"
              maxLength={2}
            />
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="notes"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Observações
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={4}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-500"
              placeholder="Informações adicionais"
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Salvar empresa
            </button>
          </div>
        </form>
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            Empresas cadastradas
          </h2>
          <span className="text-sm text-slate-500">
            {companies.length} registro(s)
          </span>
        </div>

        {companies.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-slate-300 px-4 py-8 text-center text-sm text-slate-500">
            Nenhuma empresa cadastrada ainda.
          </div>
        ) : (
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-2">
              <thead>
                <tr className="text-left text-sm text-slate-500">
                  <th className="px-4 py-2 font-medium">Nome</th>
                  <th className="px-4 py-2 font-medium">Documento</th>
                  <th className="px-4 py-2 font-medium">Cidade/UF</th>
                  <th className="px-4 py-2 font-medium">Contato</th>
                  <th className="px-4 py-2 font-medium">Status</th>
                  <th className="px-4 py-2 font-medium text-right">Ações</th>
                </tr>
              </thead>

              <tbody>
                {companies.map((company) => (
                  <tr key={company.id} className="bg-slate-50">
                    <td className="rounded-l-xl px-4 py-3">
                      <div className="font-medium text-slate-900">
                        {company.name}
                      </div>
                      <div className="text-sm text-slate-500">
                        {company.legal_name || "-"}
                      </div>
                    </td>

                    <td className="px-4 py-3 text-sm text-slate-700">
                      {company.document_number || "-"}
                    </td>

                    <td className="px-4 py-3 text-sm text-slate-700">
                      {company.city && company.state
                        ? `${company.city} / ${company.state}`
                        : "-"}
                    </td>

                    <td className="px-4 py-3 text-sm text-slate-700">
                      {company.email || company.phone || "-"}
                    </td>

                    <td className="px-4 py-3 text-sm text-slate-700">
                      {company.status === "active" ? "Ativo" : "Inativo"}
                    </td>

                    <td className="rounded-r-xl px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/companies/${company.id}`}
                          className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                        >
                          Editar
                        </Link>

                        <form action={deleteCompanyAction}>
                          <input type="hidden" name="id" value={company.id} />
                          <DeleteCompanyButton />
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
