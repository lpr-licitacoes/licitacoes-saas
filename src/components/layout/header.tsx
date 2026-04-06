import { logoutAction } from "@/app/(dashboard)/actions";

export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
      <h1 className="text-lg font-semibold text-slate-900">
        Sistema de Licitações
      </h1>

      <form action={logoutAction}>
        <button className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
          Sair
        </button>
      </form>
    </header>
  );
}