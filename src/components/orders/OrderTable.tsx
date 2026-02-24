"use client";

import { orderStatusMapper, type Order } from "@/models/types/order";

type OrderTableProps = {
  orders: Order[];
  onViewOrder: (order: Order) => void;
};

export default function OrderTable({ orders, onViewOrder }: OrderTableProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price);
  };

  if (orders.length === 0) {
    return (
      <div className="rounded-xl bg-white p-12 text-center shadow-sm ring-1 ring-[color-mix(in_oklab,var(--foreground)_8%,transparent_92%)]">
        <p className="text-sm text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
          Nenhum pedido encontrado
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-[color-mix(in_oklab,var(--foreground)_8%,transparent_92%)]">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[color-mix(in_oklab,var(--foreground)_8%,transparent_92%)]">
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                PEDIDO
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                CLIENTE
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                STATUS
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                TOTAL
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                DATA
              </th>
              <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                AÇÕES
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[color-mix(in_oklab,var(--foreground)_5%,transparent_95%)]">
            {orders.map((order) => (
              <tr
                key={order.id}
                className="transition hover:bg-[color-mix(in_oklab,var(--foreground)_2%,transparent_98%)]"
              >
                <td className="whitespace-nowrap px-6 py-4">
                  <div>
                    <p className="text-sm font-medium text-(--foreground)">
                      #{order.id}
                    </p>
                    <p className="text-xs text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                      {order.orderItems.length} {order.orderItems.length === 1 ? "item" : "itens"}
                    </p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div>
                    <p className="text-sm font-medium text-(--foreground)">
                      {order.user.name}
                    </p>
                    <p className="text-xs text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                      {order.user.email}
                    </p>
                  </div>
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <span className="inline-flex rounded-full border border-[color-mix(in_oklab,var(--foreground)_20%,transparent_80%)] bg-[color-mix(in_oklab,var(--foreground)_3%,transparent_97%)] px-3 py-1 text-xs font-medium text-(--foreground)">
                    {orderStatusMapper.get(order.status)}
                  </span>
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <p className="text-sm font-semibold text-(--foreground)">
                    {formatPrice(order.totalAmount)}
                  </p>
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <div>
                    <p className="text-sm text-(--foreground)">{new Date(order.createdAt).toLocaleDateString('pt-BR')}</p>
                    <p className="text-xs text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                      {new Date(order.createdAt).toLocaleTimeString('pt-BR')}
                    </p>
                  </div>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-right">
                  <button
                    onClick={() => onViewOrder(order)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[color-mix(in_oklab,var(--foreground)_15%,transparent_85%)] bg-white px-3 py-1.5 text-xs font-medium text-(--foreground) transition hover:bg-[color-mix(in_oklab,var(--foreground)_3%,transparent_97%)]"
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
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                    Ver
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
