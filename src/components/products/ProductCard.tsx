"use client";

import { Product } from "@/models/types/product";
import Image from "next/image";

function ProductCard({
  product,
  onEdit,
  onDelete,
}: {
  product: Product;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const formatPrice = (price: string) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(parseFloat(price) || 0);
  };

  return (
    <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-[color-mix(in_oklab,var(--foreground)_8%,transparent_92%)]">
      {/* Product Image */}
      <div className="mb-4 aspect-square w-full overflow-hidden rounded-lg bg-[color-mix(in_oklab,var(--foreground)_5%,transparent_95%)]">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={400}
            height={400}
            className="h-full w-full object-cover"
            unoptimized
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <svg className="h-16 w-16 text-[color-mix(in_oklab,var(--foreground)_20%,transparent_80%)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="mb-3">
        <h3 className="mb-1 text-lg font-semibold text-(--foreground)">
          {product.name}
        </h3>
        <p className="text-sm text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)] line-clamp-2">
          {product.description}
        </p>
      </div>

      {/* Price and Stock */}
      <div className="mb-3 space-y-1">
        <p className="text-xl font-semibold text-(--foreground)">
          {formatPrice(product.price)}
        </p>
        <p className="text-sm text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
          Estoque: {product.quantity}
        </p>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={onEdit}
          className="flex-1 rounded-lg border border-[color-mix(in_oklab,var(--foreground)_15%,transparent_85%)] bg-white px-3 py-2 text-sm font-medium text-(--foreground) transition hover:bg-[color-mix(in_oklab,var(--foreground)_3%,transparent_97%)]"
        >
          Editar
        </button>
        <button
          onClick={onDelete}
          className="flex-1 rounded-lg border border-[color-mix(in_oklab,#ef4444_30%,transparent_70%)] bg-white px-3 py-2 text-sm font-medium text-[#dc2626] transition hover:bg-[color-mix(in_oklab,#ef4444_5%,transparent_95%)]"
        >
          Excluir
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
