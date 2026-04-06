"use client";

export default function DeleteCompanyButton() {
  return (
    <button
      type="submit"
      onClick={(e) => {
        const confirmed = window.confirm(
          "Tem certeza que deseja excluir esta empresa?"
        );

        if (!confirmed) {
          e.preventDefault();
        }
      }}
      className="rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
    >
      Excluir
    </button>
  );
}