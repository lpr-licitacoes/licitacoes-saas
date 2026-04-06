type CompanyOption = {
  id: string;
  name: string;
};

type UserOption = {
  id: string;
  full_name: string | null;
  email: string | null;
};

type OpportunityFormValues = {
  id?: string;
  company_id?: string | null;
  owner_user_id?: string | null;
  title?: string | null;
  agency?: string | null;
  portal?: string | null;
  modality?: string | null;
  process_number?: string | null;
  object_description?: string | null;
  estimated_value?: number | null;
  proposal_value?: number | null;
  bid_opening_at?: string | null;
  edital_url?: string | null;
  status?: string | null;
  adherence_score?: number | null;
  notes?: string | null;
};

type OpportunityFormProps = {
  action: (formData: FormData) => void | Promise<void>;
  companies: CompanyOption[];
  users: UserOption[];
  values?: OpportunityFormValues;
  submitLabel: string;
};

const STATUS_OPTIONS = [
  { value: "mapped", label: "Mapeada" },
  { value: "analyzing", label: "Analisando" },
  { value: "viable", label: "Viável" },
  { value: "proposal", label: "Em proposta" },
  { value: "submitted", label: "Enviada" },
  { value: "won", label: "Ganha" },
  { value: "lost", label: "Perdida" },
];

function toDateTimeLocal(value?: string | null) {
  if (!value) return "";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  const offset = date.getTimezoneOffset();
  const localDate = new Date(date.getTime() - offset * 60 * 1000);

  return localDate.toISOString().slice(0, 16);
}

export function OpportunityForm({
  action,
  companies,
  users,
  values,
  submitLabel,
}: OpportunityFormProps) {
  return (
    <form action={action} className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Dados da oportunidade
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Preencha os dados principais da licitação.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <label
              htmlFor="title"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Título *
            </label>
            <input
              id="title"
              name="title"
              required
              defaultValue={values?.title ?? ""}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-400"
              placeholder="Ex.: Pregão eletrônico para software de ponto"
            />
          </div>

          <div>
            <label
              htmlFor="company_id"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Empresa
            </label>
            <select
              id="company_id"
              name="company_id"
              defaultValue={values?.company_id ?? ""}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-400"
            >
              <option value="">Selecione</option>
              {companies.map((company) => (
                <option key={company.id} value={company.id}>
                  {company.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="owner_user_id"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Responsável
            </label>
            <select
              id="owner_user_id"
              name="owner_user_id"
              defaultValue={values?.owner_user_id ?? ""}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-400"
            >
              <option value="">Selecione</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.full_name || user.email || "Usuário sem nome"}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="agency"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Órgão
            </label>
            <input
              id="agency"
              name="agency"
              defaultValue={values?.agency ?? ""}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-400"
              placeholder="Ex.: Prefeitura / Conselho / Tribunal"
            />
          </div>

          <div>
            <label
              htmlFor="portal"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Portal
            </label>
            <input
              id="portal"
              name="portal"
              defaultValue={values?.portal ?? ""}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-400"
              placeholder="Ex.: Compras.gov, BEC, BBMNET"
            />
          </div>

          <div>
            <label
              htmlFor="modality"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Modalidade
            </label>
            <input
              id="modality"
              name="modality"
              defaultValue={values?.modality ?? ""}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-400"
              placeholder="Ex.: Pregão eletrônico"
            />
          </div>

          <div>
            <label
              htmlFor="process_number"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Número do processo
            </label>
            <input
              id="process_number"
              name="process_number"
              defaultValue={values?.process_number ?? ""}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-400"
              placeholder="Ex.: 123/2026"
            />
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="object_description"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Objeto / descrição
            </label>
            <textarea
              id="object_description"
              name="object_description"
              rows={4}
              defaultValue={values?.object_description ?? ""}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-400"
              placeholder="Descreva o objeto da licitação"
            />
          </div>

          <div>
            <label
              htmlFor="estimated_value"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Valor estimado
            </label>
            <input
              id="estimated_value"
              name="estimated_value"
              type="number"
              step="0.01"
              defaultValue={values?.estimated_value ?? ""}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-400"
              placeholder="0,00"
            />
          </div>

          <div>
            <label
              htmlFor="proposal_value"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Valor da proposta
            </label>
            <input
              id="proposal_value"
              name="proposal_value"
              type="number"
              step="0.01"
              defaultValue={values?.proposal_value ?? ""}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-400"
              placeholder="0,00"
            />
          </div>

          <div>
            <label
              htmlFor="bid_opening_at"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Data da abertura
            </label>
            <input
              id="bid_opening_at"
              name="bid_opening_at"
              type="datetime-local"
              defaultValue={toDateTimeLocal(values?.bid_opening_at)}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-400"
            />
          </div>

          <div>
            <label
              htmlFor="status"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Status
            </label>
            <select
              id="status"
              name="status"
              defaultValue={values?.status ?? "mapped"}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-400"
            >
              {STATUS_OPTIONS.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="adherence_score"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Score de aderência
            </label>
            <input
              id="adherence_score"
              name="adherence_score"
              type="number"
              min={0}
              max={100}
              defaultValue={values?.adherence_score ?? ""}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-400"
              placeholder="0 a 100"
            />
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="edital_url"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              URL do edital
            </label>
            <input
              id="edital_url"
              name="edital_url"
              type="url"
              defaultValue={values?.edital_url ?? ""}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-400"
              placeholder="https://..."
            />
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="notes"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Observações
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={4}
              defaultValue={values?.notes ?? ""}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-400"
              placeholder="Anotações internas sobre a oportunidade"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3">
        <a
          href="/opportunities"
          className="inline-flex items-center rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          Cancelar
        </a>

        <button
          type="submit"
          className="inline-flex items-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}