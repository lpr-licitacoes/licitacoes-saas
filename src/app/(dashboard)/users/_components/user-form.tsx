import { UserSubmitButton } from "./user-submit-button";

type UserFormValues = {
  user_id?: string;
  full_name?: string | null;
  email?: string | null;
  role?: string | null;
  is_active?: boolean | null;
};

type UserFormProps = {
  action: (formData: FormData) => void | Promise<void>;
  values?: UserFormValues;
  submitLabel: string;
  submitPendingLabel: string;
  showPasswordField?: boolean;
};

function inputClassName() {
  return "h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-slate-400 focus:ring-4 focus:ring-slate-100";
}

export function UserForm({
  action,
  values,
  submitLabel,
  submitPendingLabel,
  showPasswordField = false,
}: UserFormProps) {
  return (
    <form action={action} className="space-y-6">
      {values?.user_id ? (
        <input type="hidden" name="user_id" value={values.user_id} />
      ) : null}

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">Dados do usuário</h2>
          <p className="mt-1 text-sm text-slate-600">
            Informações de acesso e vínculo com o tenant.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2 md:col-span-2">
            <span className="text-sm font-medium text-slate-700">Nome completo *</span>
            <input
              name="full_name"
              defaultValue={values?.full_name ?? ""}
              required
              className={inputClassName()}
              placeholder="Ex.: João da Silva"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700">E-mail *</span>
            <input
              type="email"
              name="email"
              defaultValue={values?.email ?? ""}
              required
              disabled={!showPasswordField}
              className={`${inputClassName()} disabled:bg-slate-100 disabled:text-slate-500`}
              placeholder="usuario@empresa.com"
            />
          </label>

          {showPasswordField ? (
            <>
              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">Senha provisória *</span>
                <input
                  type="password"
                  name="password"
                  minLength={6}
                  required
                  className={inputClassName()}
                  placeholder="Mínimo 6 caracteres"
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">Perfil</span>
                <select
                  name="role"
                  defaultValue={values?.role ?? "member"}
                  className={inputClassName()}
                >
                  <option value="admin">Admin</option>
                  <option value="member">Usuário</option>
                </select>
              </label>
            </>
          ) : (
            <label className="space-y-2">
              <span className="text-sm font-medium text-slate-700">Perfil</span>
              <select
                name="role"
                defaultValue={values?.role ?? "member"}
                className={inputClassName()}
              >
                <option value="admin">Admin</option>
                <option value="member">Usuário</option>
              </select>
            </label>
          )}

          <label className="inline-flex items-center gap-3 md:col-span-2">
            <input
              type="checkbox"
              name="is_active"
              defaultChecked={values?.is_active ?? true}
              className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-300"
            />
            <span className="text-sm font-medium text-slate-700">Usuário ativo</span>
          </label>
        </div>
      </section>

      <div className="flex items-center justify-end">
        <UserSubmitButton
          label={submitLabel}
          pendingLabel={submitPendingLabel}
        />
      </div>
    </form>
  );
}