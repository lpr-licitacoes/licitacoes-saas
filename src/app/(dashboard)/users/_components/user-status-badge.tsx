type UserStatusBadgeProps = {
  status: string | null;
};

export function UserStatusBadge({ status }: UserStatusBadgeProps) {
  const isActive = status === "active";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${
        isActive
          ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
          : "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
      }`}
    >
      {isActive ? "Ativo" : "Inativo"}
    </span>
  );
}