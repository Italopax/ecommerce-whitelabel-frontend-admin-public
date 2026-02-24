"use client";

import { useEffect, useState } from "react";
import OrderDetailsPanel from "@/components/orders/OrderDetailsPanel";
import OrderTable from "@/components/orders/OrderTable";
import { Order, OrderStatus } from "@/models/types/order";
import { getOrders } from "@/services/order";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "Todos">("Todos");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = orders.filter((order) => {
    const matchesStatus = statusFilter === "Todos" || order.status === Number(statusFilter);

    return matchesStatus;
  });

  useEffect(() => {
    async function fetchOrders() {
      const data = await getOrders()
        .catch((error) => {
          console.error("Erro ao buscar pedidos:", error);
        });
      
      setOrders(data);
    }

    fetchOrders();
  }, []);

  return (
    <>
      <div className="flex-1 overflow-hidden bg-(--background)">
        {/* Main Content */}
        <div className="h-full overflow-y-auto">
          <div className="mx-auto max-w-7xl px-6 py-8">
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-3xl font-semibold text-(--foreground)">
                Pedidos
              </h1>
              <p className="mt-1 text-sm text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                Gerencie os pedidos da sua loja
              </p>
            </div>

            {/* Search and Filter */}
            <div className="mb-6 flex flex-col gap-4 sm:flex-row">
              <div className="relative flex-1">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <svg
                    className="h-5 w-5 text-[color-mix(in_oklab,var(--foreground)_40%,transparent_60%)]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar por cliente ou número do pedido..."
                  className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-10 py-2.5 text-sm text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
                />
              </div>

              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value as OrderStatus | "Todos")
                  }
                  className="appearance-none rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-4 py-2.5 pr-10 text-sm text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
                >
                  <option value="Todos">Todos os status</option>
                  <option value={1}>Pendente</option>
                  <option value={2}>Preparando</option>
                  <option value={3}>Enviado</option>
                  <option value={4}>Entregue</option>
                  <option value={5}>Cancelado</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                  <svg
                    className="h-5 w-5 text-[color-mix(in_oklab,var(--foreground)_40%,transparent_60%)]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Orders Table */}
            <OrderTable
              orders={filteredOrders}
              onViewOrder={(order) => setSelectedOrder(order)}
            />
          </div>
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <OrderDetailsPanel
          orderId={selectedOrder.id}
          onClose={() => setSelectedOrder(null)}
          setOrders={setOrders}
        />
      )}
    </>
  );
}
