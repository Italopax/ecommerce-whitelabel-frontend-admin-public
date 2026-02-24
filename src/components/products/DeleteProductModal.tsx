"use client";

import Error from "@/components/error";

type DeleteProductModalProps = {
  productName: string;
  onClose: () => void;
  onConfirm: () => void;
  error: string | null;
};

export default function DeleteProductModal({
  productName,
  onClose,
  onConfirm,
  error,
}: DeleteProductModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <h2 className="mb-4 text-2xl font-semibold text-(--foreground)">
          Excluir produto?
        </h2>
        <p className="mb-6 text-sm text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
          Tem certeza que deseja excluir &quot;{productName}&quot;? Esta ação não pode ser
          desfeita.
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-lg border border-[color-mix(in_oklab,var(--foreground)_15%,transparent_85%)] bg-white px-6 py-2.5 text-sm font-medium text-(--foreground) transition hover:bg-[color-mix(in_oklab,var(--foreground)_3%,transparent_97%)]"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className="rounded-lg bg-[#dc2626] px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#b91c1c]"
          >
            Excluir
          </button>
        </div>
        <Error>{error}</Error>
      </div>
    </div>
  );
}
