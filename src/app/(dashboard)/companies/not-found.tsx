import Link from "next/link";

export default function CompanyNotFound() {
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