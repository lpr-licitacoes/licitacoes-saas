type CompanyFeedbackProps = {
  success?: string;
  error?: string;
};

const successMessages: Record<string, string> = {
  created: "Empresa criada com sucesso.",
  updated: "Empresa atualizada com sucesso.",
  deleted: "Empresa removida com sucesso.",
};

export function CompanyFeedback({ success, error }: CompanyFeedbackProps) {
  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
        {decodeURIComponent(error)}
      </div>
    );
  }

  if (success && successMessages[success]) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
        {successMessages[success]}
      </div>
    );
  }

  return null;
}