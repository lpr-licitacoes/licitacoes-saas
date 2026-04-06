import Link from "next/link";

const menu = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Tenants", href: "/tenants" },
  { name: "Usuários", href: "/users" },
  { name: "Empresas", href: "/companies" },
  { name: "Oportunidades", href: "/opportunities" },
  { name: "Negócios", href: "/deals" },
  { name: "Agenda", href: "/events" },
  { name: "Documentos", href: "/documents" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 border-r border-slate-200 bg-white">
      <div className="px-6 py-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          LicitaSaaS
        </p>
        <h2 className="mt-2 text-xl font-bold text-slate-900">Painel</h2>
      </div>

      <nav className="space-y-1 px-3">
        {menu.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="block rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}