"use client";

import { useRef } from "react";
import { Trash2 } from "lucide-react";
import { deleteCompanyAction } from "../actions";

type CompanyDeleteButtonProps = {
  companyId: string;
  companyName: string;
};

export function CompanyDeleteButton({
  companyId,
  companyName,
}: CompanyDeleteButtonProps) {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form ref={formRef} action={deleteCompanyAction}>
      <input type="hidden" name="id" value={companyId} />

      <button
        type="button"
        onClick={() => {
          const confirmed = window.confirm(
            `Deseja realmente excluir a empresa "${companyName}"?`
          );

          if (!confirmed) return;

          formRef.current?.requestSubmit();
        }}
        className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-50"
      >
        <Trash2 className="h-4 w-4" />
        Excluir
      </button>
    </form>
  );
}