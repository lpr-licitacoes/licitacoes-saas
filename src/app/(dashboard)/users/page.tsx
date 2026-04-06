import Link from "next/link";
import { redirect } from "next/navigation";
import { Plus, Users } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { UserStatusBadge } from "./_components/user-status-badge";
import { UserToggleStatusButton } from "./_components/user-toggle-status-button";

async function getCurrentTenantId() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: membership, error } = await supabase
    .from("tenant_members")
    .select("tenant_id")
    .eq("user_id", user.id)
    .single();

  if (error || !membership) {
    throw new Error("Tenant não encontrado.");
  }

  return membership.tenant_id;
}

export default async function UsersPage() {
  const supabase = await createClient();
  const tenantId = await getCurrentTenantId();

  const { data: memberships, error: membershipError } = await supabase
    .from("tenant_members")
    .select("id, tenant_id, user_id, role, status, created_at")
    .eq("tenant_id", tenantId)
    .order("created_at", { ascending: false });

  if (membershipError) {
    throw new Error(membershipError.message);
  }

  const userIds = (memberships ?? []).map((item) => item.user_id);

  const { data: profiles, error: profilesError } = userIds.length
    ? await supabase
        .from("profiles")
        .select("id, full_name, email, is_active")
        .in("id", userIds)
    : { data: [], error: null };

  if (profilesError) {
    throw new Error(profilesError.message);
  }

  const profilesMap = new Map(
    (profiles ?? []).map((profile) => [profile.id, profile]),
  );

  const rows = (memberships ?? []).map((member) => {
    const profile = profilesMap.get(member.user_id);

    return {
      user_id: member.user_id,
      full_name: profile?.full_name ?? "-",
      email: profile?.email ?? "-",
      role: member.role,
      status: member.status,
    };
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Usuários
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Gerencie os usuários vinculados ao tenant atual.
          </p>
        </div>

        <Link
          href="/users/new"
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          <Plus className="h-4 w-4" />
          Novo usuário
        </Link>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Users className="h-4 w-4" />
            {rows.length} usuário(s) cadastrado(s)
          </div>
        </div>

        {!rows.length ? (
          <div className="px-6 py-16 text-center">
            <h2 className="text-lg font-semibold text-slate-900">
              Nenhum usuário cadastrado
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Cadastre o primeiro usuário para começar a gerenciar acessos.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left">
              <thead className="bg-slate-50">
                <tr className="text-xs uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-3 font-medium">Nome</th>
                  <th className="px-5 py-3 font-medium">E-mail</th>
                  <th className="px-5 py-3 font-medium">Perfil</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium text-right">Ações</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">
                {rows.map((row) => (
                  <tr key={row.user_id}>
                    <td className="px-5 py-4 font-medium text-slate-900">
                      {row.full_name}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {row.email}
                    </td>
                    <td className="px-5 py-4 text-sm capitalize text-slate-600">
                      {row.role}
                    </td>
                    <td className="px-5 py-4">
                      <UserStatusBadge status={row.status} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/users/${row.user_id}`}
                          className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                        >
                          Editar
                        </Link>

                        <UserToggleStatusButton
                          userId={row.user_id}
                          currentStatus={row.status}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
