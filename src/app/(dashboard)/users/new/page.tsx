import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { createTenantUserAction } from "../actions";
import { UserForm } from "../_components/user-form";

export default function NewUserPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <Link
          href="/users"
          className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para usuários
        </Link>

        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Novo usuário
        </h1>

        <p className="mt-1 text-sm text-slate-600">
          Crie um novo acesso para o tenant atual.
        </p>
      </div>

      <UserForm
        action={createTenantUserAction}
        submitLabel="Salvar usuário"
        submitPendingLabel="Salvando..."
        showPasswordField
      />
    </div>
  );
}