"use client";

import { StoreSettings } from "@/models/types/settings";
import { getStoreConfig, getStoreConfigBucket, updateStoreConfig } from "@/services";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Error from "@/components/error";
import { uploadImage } from "@/services/shared";

export default function SettingsPage() {
  const router = useRouter();

  const [changeImage, setChangeImage] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [settings, setSettings] = useState<StoreSettings>({
    logo: '',
    logoUrl: null,
    storeName: "",
    primaryColor: "",
    secondaryColor: "",
    description: "",
    shippingFee: null,
    contactEmail: "",
    contactPhone: "",
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (file) {
      setSettings((prev) => ({ ...prev, logo: file }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setSettings((prev) => ({
          ...prev,
          logoUrl: reader.result as string,
        }));
      };
      reader.readAsDataURL(file);
      setChangeImage(true);
    }
  }

  function handleColorChange(field: "primaryColor" | "secondaryColor", value: string) {
    if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value)) {
      setSettings((prev) => ({ ...prev, [field]: value }));
    }
  }

  function handleshippingFeeChange(value: string) {
    setSettings((prev) => ({ ...prev, shippingFee: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    let bucketData;
    if (changeImage && settings.logo instanceof File) {
      bucketData = await getStoreConfigBucket();
      await uploadImage(bucketData.signedUrl, settings.logo);
    }

    await updateStoreConfig({
      ...settings,
      logoUrl: bucketData ? bucketData.path : '',
    }).catch((err) => {
      setError(err.message);
    });

    const storeConfig = await getStoreConfig()
      .catch((err) => {
        setError(err.message);
      });

    setSettings(storeConfig);
    router.refresh();
  }

  useEffect(() => {
    async function fetchStoreConfig() {
      const storeConfig = await getStoreConfig();
      setSettings(storeConfig);
    }

    fetchStoreConfig();
  }, []);

  return (
    <div className="flex-1 overflow-y-auto bg-(--background)">
      <div className="mx-auto  px-6 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-semibold text-(--foreground)">
            Configurações
          </h1>
          <p className="mt-1 text-sm text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
            Personalize sua loja
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Informações da Loja Card */}
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-[color-mix(in_oklab,var(--foreground)_8%,transparent_92%)]">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-(--color-secondary)">
                <svg
                  className="h-5 w-5 text-(--color-primary)"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-(--foreground)">
                  Informações da Loja
                </h2>
                <p className="text-xs text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                  Dados básicos da sua loja
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Logo Upload */}
              <div>
                <label className="mb-2 block text-sm font-medium text-(--foreground)">
                  Logo da Loja
                </label>
                <div className="flex gap-4">
                  <div className="flex h-24 w-24 items-center justify-center rounded-lg border-2 border-dashed border-[color-mix(in_oklab,var(--foreground)_20%,transparent_80%)] bg-[color-mix(in_oklab,var(--foreground)_3%,transparent_97%)]">
                    {settings.logoUrl ? (
                      <img
                        src={settings.logoUrl}
                        alt="Logo preview"
                        className="h-full w-full rounded-lg object-cover"
                      />
                    ) : (
                      <svg
                        className="h-10 w-10 text-[color-mix(in_oklab,var(--foreground)_30%,transparent_70%)]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    )}
                  </div>
                  <div className="flex flex-col justify-center">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-2 rounded-lg border border-[color-mix(in_oklab,var(--foreground)_15%,transparent_85%)] bg-white px-4 py-2 text-sm font-medium text-(--foreground) transition hover:bg-[color-mix(in_oklab,var(--foreground)_3%,transparent_97%)]"
                    >
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                        />
                      </svg>
                      Fazer upload
                    </button>
                    <p className="mt-2 text-xs text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                      PNG, JPG até 2MB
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

              {/* Store Name */}
              <div>
                <label className="mb-2 block text-sm font-medium text-(--foreground)">
                  Nome da Loja <span className="text-[#dc2626]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={settings.storeName}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, storeName: e.target.value }))
                  }
                  className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
                />
              </div>

              {/* Primary Color */}
              <div>
                <label className="mb-2 block text-sm font-medium text-(--foreground)">
                  Cor Primária
                </label>
                <div className="flex items-center gap-3">
                  <div
                    className="h-10 w-10 rounded-lg border border-[color-mix(in_oklab,var(--foreground)_15%,transparent_85%)]"
                    style={{ backgroundColor: settings.primaryColor }}
                  />
                  <input
                    type="text"
                    value={settings.primaryColor}
                    onChange={(e) =>
                      handleColorChange("primaryColor", e.target.value)
                    }
                    placeholder="#7c3aed"
                    className="flex-1 rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 font-mono text-sm text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
                  />
                </div>
              </div>

              {/* Secondary Color */}
              <div>
                <label className="mb-2 block text-sm font-medium text-(--foreground)">
                  Cor Secundária
                </label>
                <div className="flex items-center gap-3">
                  <div
                    className="h-10 w-10 rounded-lg border border-[color-mix(in_oklab,var(--foreground)_15%,transparent_85%)]"
                    style={{ backgroundColor: settings.secondaryColor }}
                  />
                  <input
                    type="text"
                    value={settings.secondaryColor}
                    onChange={(e) =>
                      handleColorChange("secondaryColor", e.target.value)
                    }
                    placeholder="#1e7a4d"
                    className="flex-1 rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 font-mono text-sm text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="mb-2 block text-sm font-medium text-(--foreground)">
                  Descrição da Loja
                </label>
                <textarea
                  value={settings.description}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, description: e.target.value }))
                  }
                  rows={4}
                  className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
                />
              </div>
            </div>
          </div>

          {/* Taxa de Entrega Card */}
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-[color-mix(in_oklab,var(--foreground)_8%,transparent_92%)]">
            <h2 className="mb-4 text-lg font-semibold text-(--foreground)">
              Taxa de Entrega
            </h2>
            <div>
              <label className="mb-2 block text-sm font-medium text-(--foreground)">
                Valor Fixo (R$)
              </label>
              <input
                type="number"
                value={settings.shippingFee || ""}
                onChange={(e) => handleshippingFeeChange(e.target.value)}
                placeholder="0,00"
                className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
              />
              <p className="mt-2 text-xs text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                Este valor será cobrado em todos os pedidos como taxa de entrega
              </p>
            </div>
          </div>

          {/* Contato Card */}
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-[color-mix(in_oklab,var(--foreground)_8%,transparent_92%)]">
            <h2 className="mb-4 text-lg font-semibold text-(--foreground)">
              Contato
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-(--foreground)">
                  E-mail de Contato
                </label>
                <input
                  type="email"
                  value={settings.contactEmail}
                  onChange={(e) =>
                    setSettings((prev) => ({
                      ...prev,
                      contactEmail: e.target.value,
                    }))
                  }
                  placeholder="contato@minhaloja.com"
                  className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-(--foreground)">
                  Telefone
                </label>
                <input
                  type="tel"
                  value={settings.contactPhone}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, contactPhone: e.target.value }))
                  }
                  placeholder="(11) 99999-9999"
                  className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
                />
              </div>
            </div>
          </div>

          {error ? (
            <Error>{error}</Error>
          ) : null}

          {/* Save Button */}
          <div className="flex justify-end pb-6">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-(--color-primary) px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[color-mix(in_oklab,var(--color-primary)_85%,black_15%)]"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2"
                />
              </svg>
              Salvar Configurações
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
