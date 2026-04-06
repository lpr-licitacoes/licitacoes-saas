"use client";

import { useFormStatus } from "react-dom";

type CompanySubmitButtonProps = {
  label: string;
  pendingLabel: string;
};

export function CompanySubmitButton({
  label,
  pendingLabel,
}: CompanySubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? pendingLabel : label}
    </button>
  );
}