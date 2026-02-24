"use client";

import { AccountData, PasswordData } from "@/models/types/admin";
import { changeLoggedAdminPassword, getAdminData, updateLoggedAdmin } from "@/services/admin";
import { useEffect, useState } from "react";

export default function AccountPage() {
  const [accountData, setAccountData] = useState<AccountData>({
    name: "",
    email: "",
  });

  const [name, setName] = useState<string>('');

  const [updateAccountError, setUpdateAccountError] = useState<string>('');

  const [passwordData, setPasswordData] = useState<PasswordData>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [updatePasswordError, setUpdatePasswordError] = useState<string>('');

  async function getAdminInfos() {
    await getAdminData()
      .then((data) => {
        setAccountData({
          email: data.email,
          name: data.name,
        });

        setName(data.name);
      })
      .catch((error) => {
        console.error("Erro ao buscar dados do administrador:", error);
      });
  }

  async function handleAccountSubmit(e: React.FormEvent) {
    e.preventDefault();
    setUpdateAccountError('');

    if (name?.trim()?.length === 0) {
      setUpdateAccountError("Nome e e-mail não podem ser vazios.");
      return;
    }

    await updateLoggedAdmin({ name })
      .then(async () => {
        await getAdminInfos();
      })
      .catch((error) => {
        setUpdateAccountError(error.message);
        return;
      });
  }

  async function handlePasswordSubmit(e: React.FormEvent) {
    e.preventDefault();
    setUpdatePasswordError('');

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setUpdatePasswordError("As senhas não coincidem!");
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setUpdatePasswordError("A senha deve ter pelo menos 6 caracteres!");
      return;
    }

    await changeLoggedAdminPassword({
      actualPassword: passwordData.currentPassword,
      newPassword: passwordData.newPassword,
    })
      .catch((error) => {
        setUpdatePasswordError(error.message);
        return;
      });

    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  }

  useEffect(() => {
    getAdminInfos();
  }, []);

  return (
    <div className="flex-1 overflow-y-auto bg-(--background)">
      <div className="mx-auto px-6 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-semibold text-(--foreground)">
            Minha Conta
          </h1>
          <p className="mt-1 text-sm text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
            Gerencie seus dados pessoais
          </p>
        </div>

        <div className="space-y-6">
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-[color-mix(in_oklab,var(--foreground)_8%,transparent_92%)]">
            <form onSubmit={handleAccountSubmit}>
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-(--color-secondary) text-(--color-primary) font-semibold text-lg">
                  i
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-(--foreground)">
                    {accountData.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <svg
                      className="h-4 w-4 text-[color-mix(in_oklab,var(--foreground)_50%,transparent_50%)]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    <p className="text-sm text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                      {accountData.email}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-(--foreground)">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) =>
                      setName(e.target.value)
                    }
                    className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-(--foreground)">
                    E-mail
                  </label>
                  <input
                    type="email"
                    value={accountData.email}
                    disabled
                    className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-[color-mix(in_oklab,var(--foreground)_3%,transparent_97%)] px-3 py-2 text-[color-mix(in_oklab,var(--foreground)_50%,transparent_50%)] shadow-sm outline-none cursor-not-allowed"
                  />
                  <p className="mt-1 text-xs text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                    O e-mail não pode ser alterado
                  </p>
                </div>
              </div>

              {updateAccountError ? (
                <p className="rounded-lg bg-[color-mix(in_oklab,#f87171_15%,transparent_85%)] px-3 py-2 text-sm text-[#991b1b] mt-4">
                  {updateAccountError}
                </p>
              ) : null}

              <div className="mt-6 flex justify-end">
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
                  Salvar Alterações
                </button>
              </div>
            </form>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-[color-mix(in_oklab,var(--foreground)_8%,transparent_92%)]">
            <h2 className="mb-6 text-lg font-semibold text-(--foreground)">
              Alterar Senha
            </h2>
            <form onSubmit={handlePasswordSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-(--foreground)">
                    Senha Atual
                  </label>
                  <input
                    type="password"
                    value={passwordData.currentPassword}
                    onChange={(e) =>
                      setPasswordData((prev) => ({
                        ...prev,
                        currentPassword: e.target.value,
                      }))
                    }
                    className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-(--foreground)">
                    Nova Senha
                  </label>
                  <input
                    type="password"
                    value={passwordData.newPassword}
                    onChange={(e) =>
                      setPasswordData((prev) => ({
                        ...prev,
                        newPassword: e.target.value,
                      }))
                    }
                    className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-(--foreground)">
                    Confirmar Senha
                  </label>
                  <input
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={(e) =>
                      setPasswordData((prev) => ({
                        ...prev,
                        confirmPassword: e.target.value,
                      }))
                    }
                    className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
                  />
                </div>
              </div>

              {updatePasswordError ? (
                <p className="rounded-lg bg-[color-mix(in_oklab,#f87171_15%,transparent_85%)] px-3 py-2 text-sm text-[#991b1b] mt-4">
                  {updatePasswordError}
                </p>
              ) : null}

              <div className="mt-6 flex justify-end">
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
                  Alterar Senha
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
