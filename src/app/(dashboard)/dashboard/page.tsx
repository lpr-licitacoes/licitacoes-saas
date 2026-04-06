import { getCurrentMembership, getCurrentProfile } from "@/lib/auth";
import type { Tenant } from "@/types/database";

export default async function DashboardPage() {
  const profile = await getCurrentProfile();
  const membership = await getCurrentMembership();

  const tenant = membership?.tenants as Tenant | undefined;

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-500">Usuário</p>
        <h2 className="mt-2 text-lg font-semibold">
          {profile.email}
        </h2>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-500">Perfil</p>
        <h2 className="mt-2 text-lg font-semibold">
          {profile.global_role}
        </h2>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-500">Tenant</p>
        <h2 className="mt-2 text-lg font-semibold">
          {tenant?.name ?? "-"}
        </h2>
      </div>
    </div>
  );
}