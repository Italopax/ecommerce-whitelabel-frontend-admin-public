"use client";

import { FormEvent, useState } from "react";
import Error from "@/components/error";

type AdminData = {
  name: string;
  email: string;
  password: string;
};

type AdminModalProps = {
  mode: "create";
  onClose: () => void;
  onSubmit: (data: AdminData) => void;
  error: string | null;
  setError: (error: string | null) => void;
};

export default function AdminModal({
  mode,
  onClose,
  onSubmit,
  error,
  setError,
}: AdminModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    onSubmit({ name, email, password });
    setName("");
    setEmail("");
    setPassword("");
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-(--foreground)">
            Convidar Administrador
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-[color-mix(in_oklab,var(--foreground)_50%,transparent_50%)] transition hover:bg-[color-mix(in_oklab,var(--foreground)_5%,transparent_95%)]"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-(--foreground)">
              Nome <span className="text-[#dc2626]">*</span>
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: João Silva"
              className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
            />
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-(--foreground)">
              E-mail <span className="text-[#dc2626]">*</span>
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Ex: joao@empresa.com"
              className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
            />
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-(--foreground)">
              Senha <span className="text-[#dc2626]">*</span>
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              minLength={6}
              className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
            />
            <p className="mt-1 text-xs text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
              Mínimo de 6 caracteres
            </p>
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
              Convidar
            </button>
          </div>

          {error ? (
            <Error>{error}</Error>
          ) : null}
        </form>
      </div>
    </div>
  );
}
