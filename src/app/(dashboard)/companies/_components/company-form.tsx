import { CompanySubmitButton } from "./company-submit-button";

type CompanyFormValues = {
  id?: string;
  name?: string | null;
  legal_name?: string | null;
  document?: string | null;
  email?: string | null;
  phone?: string | null;
  city?: string | null;
  state?: string | null;
  notes?: string | null;
  is_active?: boolean | null;
};

type CompanyFormProps = {
  action: (formData: FormData) => void | Promise<void>;
  values?: CompanyFormValues;
  submitLabel: string;
  submitPendingLabel: string;
  error?: string;
  companyId?: string;
};

function inputClassName() {
  return "h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-slate-400 focus:ring-4 focus:ring-slate-100";
}

function textareaClassName() {
  return "min-h-[120px] w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm outline-none transition focus:border-slate-400 focus:ring-4 focus:ring-slate-100";
}

export function CompanyForm({
  action,
  values,
  submitLabel,
  submitPendingLabel,
  error,
  companyId,
}: CompanyFormProps) {
  return (
    <form action={action} className="space-y-6">
      {companyId ? <input type="hidden" name="id" value={companyId} /> : null}

      {error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {decodeURIComponent(error)}
        </div>
      ) : null}

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">Dados principais</h2>
          <p className="mt-1 text-sm text-slate-600">
            Informações básicas da empresa dentro do tenant atual.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2 md:col-span-2">
            <span className="text-sm font-medium text-slate-700">Nome *</span>
            <input
              name="name"
              defaultValue={values?.name ?? ""}
              required
              className={inputClassName()}
              placeholder="Ex.: Delta Serviços"
            />
          </label>

          <label className="space-y-2 md:col-span-2">
            <span className="text-sm font-medium text-slate-700">Razão social</span>
            <input
              name="legal_name"
              defaultValue={values?.legal_name ?? ""}
              className={inputClassName()}
              placeholder="Ex.: Delta Serviços LTDA"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700">Documento</span>
            <input
              name="document"
              defaultValue={values?.document ?? ""}
              className={inputClassName()}
              placeholder="CNPJ ou CPF"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700">E-mail</span>
            <input
              type="email"
              name="email"
              defaultValue={values?.email ?? ""}
              className={inputClassName()}
              placeholder="contato@empresa.com.br"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700">Telefone</span>
            <input
              name="phone"
              defaultValue={values?.phone ?? ""}
              className={inputClassName()}
              placeholder="(11) 99999-9999"
            />
          </label>

          <div className="grid grid-cols-[1fr_100px] gap-4">
            <label className="space-y-2">
              <span className="text-sm font-medium text-slate-700">Cidade</span>
              <input
                name="city"
                defaultValue={values?.city ?? ""}
                className={inputClassName()}
                placeholder="Cidade"
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm font-medium text-slate-700">UF</span>
              <input
                name="state"
                maxLength={2}
                defaultValue={values?.state ?? ""}
                className={inputClassName()}
                placeholder="RJ"
              />
            </label>
          </div>

          <label className="space-y-2 md:col-span-2">
            <span className="text-sm font-medium text-slate-700">Observações</span>
            <textarea
              name="notes"
              defaultValue={values?.notes ?? ""}
              className={textareaClassName()}
              placeholder="Informações adicionais sobre a empresa"
            />
          </label>

          <label className="inline-flex items-center gap-3 md:col-span-2">
            <input
              type="checkbox"
              name="is_active"
              defaultChecked={values?.is_active ?? true}
              className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-300"
            />
            <span className="text-sm font-medium text-slate-700">Empresa ativa</span>
          </label>
        </div>
      </section>

      <div className="flex items-center justify-end gap-3">
        <CompanySubmitButton
          label={submitLabel}
          pendingLabel={submitPendingLabel}
        />
      </div>
    </form>
  );
}