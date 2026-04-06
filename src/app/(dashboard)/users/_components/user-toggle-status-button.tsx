"use client";

import { useRef } from "react";
import { toggleTenantUserStatusAction } from "../actions";

type UserToggleStatusButtonProps = {
  userId: string;
  currentStatus: string | null;
};

export function UserToggleStatusButton({
  userId,
  currentStatus,
}: UserToggleStatusButtonProps) {
  const formRef = useRef<HTMLFormElement>(null);

  const isActive = currentStatus === "active";
  const nextStatus = isActive ? "inactive" : "active";

  return (
    <form ref={formRef} action={toggleTenantUserStatusAction}>
      <input type="hidden" name="user_id" value={userId} />
      <input type="hidden" name="next_status" value={nextStatus} />

      <button
        type="button"
        onClick={() => formRef.current?.requestSubmit()}
        className={`inline-flex items-center rounded-lg border px-3 py-2 text-sm font-medium transition ${
          isActive
            ? "border-amber-200 text-amber-700 hover:bg-amber-50"
            : "border-emerald-200 text-emerald-700 hover:bg-emerald-50"
        }`}
      >
        {isActive ? "Inativar" : "Ativar"}
      </button>
    </form>
  );
}