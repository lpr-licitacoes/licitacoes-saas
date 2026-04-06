"use client";

import { deleteOpportunityAction } from "../actions";

type DeleteOpportunityButtonProps = {
  opportunityId: string;
};

export function DeleteOpportunityButton({
  opportunityId,
}: DeleteOpportunityButtonProps) {
  const deleteAction = deleteOpportunityAction.bind(null, opportunityId);

  return (
    <form
      action={deleteAction}
      onSubmit={(event) => {
        const confirmed = window.confirm(
          "Tem certeza que deseja excluir esta oportunidade?"
        );

        if (!confirmed) {
          event.preventDefault();
        }
      }}
    >
      <button
        type="submit"
        className="inline-flex items-center rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
      >
        Excluir
      </button>
    </form>
  );
}