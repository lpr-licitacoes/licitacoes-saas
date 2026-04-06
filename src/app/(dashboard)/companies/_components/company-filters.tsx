"use client";

import { useEffect, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";

type CompanyFiltersProps = {
  initialQuery: string;
  initialStatus: string;
};

export function CompanyFilters({
  initialQuery,
  initialStatus,
}: CompanyFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const currentSearchParams = useSearchParams();

  const [query, setQuery] = useState(initialQuery);
  const [status, setStatus] = useState(initialStatus);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const timeout = setTimeout(() => {
      const params = new URLSearchParams(currentSearchParams.toString());

      if (query.trim()) {
        params.set("q", query.trim());
      } else {
        params.delete("q");
      }

      if (status && status !== "all") {
        params.set("status", status);
      } else {
        params.delete("status");
      }

      params.delete("page");

      startTransition(() => {
        router.replace(`${pathname}${params.toString() ? `?${params.toString()}` : ""}`);
      });
    }, 300);

    return () => clearTimeout(timeout);
  }, [query, status, router, pathname, currentSearchParams]);

  return (
    <div className="grid gap-4 md:grid-cols-[1fr_200px_auto]">
      <label className="relative">
        <span className="sr-only">Buscar empresa</span>
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Buscar por nome, razão social, documento, e-mail ou cidade"
          className="h-11 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-slate-400 focus:ring-4 focus:ring-slate-100"
        />
      </label>

      <label>
        <span className="sr-only">Status</span>
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-slate-400 focus:ring-4 focus:ring-slate-100"
        >
          <option value="all">Todos os status</option>
          <option value="active">Somente ativas</option>
          <option value="inactive">Somente inativas</option>
        </select>
      </label>

      <button
        type="button"
        onClick={() => {
          setQuery("");
          setStatus("all");
        }}
        className="h-11 rounded-xl border border-slate-300 px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
      >
        {isPending ? "Atualizando..." : "Limpar"}
      </button>
    </div>
  );
}