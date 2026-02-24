"use client";

import { useEffect, useState } from "react";
import AdminModal from "@/components/administrators/AdminModal";
import { createAdmin, deleteAdmin, getAllAdmins } from "@/services/admin";
import { Administrator } from "@/models/types/admin";

export default function AdministratorsPage() {
  const [administrators, setAdministrators] = useState<Administrator[]>([]);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const [error, setError] = useState<string | null>(null);

  async function handleCreateAdmin(adminData: {
    name: string;
    email: string;
    password: string;
  }) {
    const newAdmin: Administrator = {
      name: adminData.name,
      email: adminData.email,
      password: adminData.password,
    };

    await createAdmin(newAdmin);

    const admins = await getAllAdmins();
    setAdministrators(admins);

    setIsCreateModalOpen(false);
  }

  async function handleDeleteAdmin(adminId: string) {
    await deleteAdmin({ adminId });

    const admins = await getAllAdmins();
    setAdministrators(admins);
  }

  useEffect(() => {
    async function fetchAdmins() {
      const admins = await getAllAdmins();
  
      setAdministrators(admins);
    }

    fetchAdmins();
  }, []);

  return (
    <div className="flex-1 overflow-y-auto bg-(--background)">
      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Header */}
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-(--foreground)">
              Administradores
            </h1>
            <p className="mt-1 text-sm text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
              Gerencie os administradores da loja
            </p>
          </div>
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-(--color-primary) px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[color-mix(in_oklab,var(--color-primary)_85%,black_15%)]"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Convidar Admin
          </button>
        </div>

        {/* Administrators List or Empty State */}
        {administrators.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl bg-white p-12 shadow-sm ring-1 ring-[color-mix(in_oklab,var(--foreground)_8%,transparent_92%)]">
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[color-mix(in_oklab,var(--foreground)_5%,transparent_95%)]">
              <svg
                className="h-12 w-12 text-[color-mix(in_oklab,var(--foreground)_30%,transparent_70%)]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            </div>
            <h3 className="mb-2 text-xl font-semibold text-(--foreground)">
              Nenhum administrador encontrado
            </h3>
            <p className="mb-6 text-center text-sm text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
              Convide administradores para gerenciar a loja
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-[color-mix(in_oklab,var(--foreground)_8%,transparent_92%)]">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[color-mix(in_oklab,var(--foreground)_8%,transparent_92%)]">
                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                      Nome
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                      E-mail
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                      Ações
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[color-mix(in_oklab,var(--foreground)_5%,transparent_95%)]">
                  {administrators.map((admin) => (
                    <tr
                      key={admin.id}
                      className="transition hover:bg-[color-mix(in_oklab,var(--foreground)_2%,transparent_98%)]"
                    >
                      <td className="whitespace-nowrap px-6 py-4">
                        <p className="text-sm font-medium text-(--foreground)">
                          {admin.name}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-(--foreground)">
                          {admin.email}
                        </p>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right">
                        <button
                          onClick={() => handleDeleteAdmin(admin.id!)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[color-mix(in_oklab,#ef4444_30%,transparent_70%)] bg-white px-3 py-1.5 text-xs font-medium text-[#dc2626] transition hover:bg-[color-mix(in_oklab,#ef4444_5%,transparent_95%)]"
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
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                          Excluir
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Create Admin Modal */}
        {isCreateModalOpen && (
          <AdminModal
            mode="create"
            onClose={() => setIsCreateModalOpen(false)}
            onSubmit={handleCreateAdmin}
            error={error}
            setError={setError}
          />
        )}
      </div>
    </div>
  );
}
