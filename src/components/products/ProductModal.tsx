"use client";

import { Product } from "@/models/types/product";
import { FormEvent, useState, useRef } from "react";
import Error from "@/components/error";

type ProductModalProps = {
  mode: "create" | "edit";
  product?: Product;
  onClose: () => void;
  onSubmit: (data: Product) => void;
  error: string | null;
  setChangeImage?: (value: boolean) => void
};

export default function ProductModal({
  mode,
  product,
  onClose,
  onSubmit,
  error,
  setChangeImage,
}: ProductModalProps) {
  const [name, setName] = useState(product?.name || "");
  const [description, setDescription] = useState(product?.description || "");
  const [price, setPrice] = useState(product?.price.toString() || "0,00");
  const [quantity, setQuantity] = useState(product?.quantity.toString() || "0");

  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(
    product?.imageUrl || null
  );

  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    
      setChangeImage?.(true);
    }
  }

  function handlePriceChange(value: string) {
    const cleaned = value.replace(/[^\d,]/g, "");
    const numericValue = cleaned.replace(",", ".");
    setPrice(numericValue);
  }

  function formatPriceForSubmit(priceStr: string): string {
    return priceStr.replace(",", ".") || "0";
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onSubmit({
      name,
      description,
      price: formatPriceForSubmit(price),
      quantity: parseInt(quantity) || 0,
      image,
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-(--foreground)">
            {mode === "create" ? "Novo Produto" : "Editar Produto"}
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-[color-mix(in_oklab,var(--foreground)_50%,transparent_50%)] transition hover:bg-[color-mix(in_oklab,var(--foreground)_5%,transparent_95%)]"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Image Upload */}
          <div>
            <label className="mb-2 block text-sm font-medium text-(--foreground)">
              Imagem do Produto
            </label>
            <div className="flex gap-4">
              <div className="flex h-32 w-32 items-center justify-center rounded-lg border-2 border-dashed border-[color-mix(in_oklab,var(--foreground)_20%,transparent_80%)] bg-[color-mix(in_oklab,var(--foreground)_3%,transparent_97%)]">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="h-full w-full rounded-lg object-cover"
                  />
                ) : (
                  <svg className="h-12 w-12 text-[color-mix(in_oklab,var(--foreground)_30%,transparent_70%)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                )}
              </div>
              <div className="flex flex-col justify-center">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-lg border border-[color-mix(in_oklab,var(--foreground)_15%,transparent_85%)] bg-white px-4 py-2 text-sm font-medium text-(--foreground) transition hover:bg-[color-mix(in_oklab,var(--foreground)_3%,transparent_97%)]"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  Fazer upload
                </button>
                <p className="mt-2 text-xs text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                  PNG, JPG até 5MB
                </p>
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/jpg"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>

          {/* Product Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-(--foreground)">
              Nome do Produto <span className="text-[#dc2626]">*</span>
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Camiseta Básica"
              className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
            />
          </div>

          {/* Description */}
          <div>
            <label className="mb-2 block text-sm font-medium text-(--foreground)">
              Descrição
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descreva o produto..."
              rows={4}
              className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
            />
          </div>

          {/* Price and quantity */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-(--foreground)">
                Preço (R$)<span className="text-[#dc2626]">*</span>
              </label>
              <input
                type="text"
                required
                value={price}
                onChange={(e) => handlePriceChange(e.target.value)}
                placeholder="0,00"
                className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-(--foreground)">
                Estoque
              </label>
              <input
                type="number"
                min="0"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="0"
                className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[color-mix(in_oklab,var(--foreground)_15%,transparent_85%)] bg-white px-6 py-2.5 text-sm font-medium text-(--foreground) transition hover:bg-[color-mix(in_oklab,var(--foreground)_3%,transparent_97%)]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-lg bg-(--color-primary) px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[color-mix(in_oklab,var(--color-primary)_85%,black_15%)]"
            >
              {mode === "create" ? "Criar Produto" : "Salvar Alterações"}
            </button>
          </div>

          {error && (
            <Error>{error}</Error>
          )}
        </form>
      </div>
    </div>
  );
}
