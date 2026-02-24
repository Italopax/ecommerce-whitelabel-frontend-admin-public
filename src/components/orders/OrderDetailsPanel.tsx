"use client";

import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Order, OrderStatus, orderStatusMapper } from "@/models/types/order";
import { getOrderDetail, getOrders, updateOrder } from "@/services/order";
import Error from "@/components/error";
import { useRouter } from "next/navigation";

type OrderDetailsPanelProps = {
  orderId: string;
  onClose: () => void;
  setOrders: Dispatch<SetStateAction<Order[]>>;
};

export default function OrderDetailsPanel({
  orderId,
  onClose,
  setOrders,
}: OrderDetailsPanelProps) {
  const router = useRouter();

  const [order, setOrder] = useState<Order>({} as Order);
  const [error, setError] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus>(order.status);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price);
  };

  async function handleSaveStatus() {
    setError(null);

    await updateOrder({ id: order.id, status: selectedStatus })
      .catch((error) => {
        setError(error.message);
      });

    const data = await getOrders()
      .catch((error) => {
        console.error("Erro ao buscar pedidos:", error);
      });
    
    setOrders(data);
}

  useEffect(() => {
    async function fetchOrder() {
      const data = await getOrderDetail(orderId)
        .catch((error) => {
          console.error("Erro ao buscar detalhes do pedido:", error);
        });
      
      setOrder(data);
      setSelectedStatus(data.status);
    }

    fetchOrder();
  }, []);

  return (
    <>
      {/* Overlay escuro */}
      <div
        className="fixed inset-0 z-40 bg-black/50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed right-0 top-0 z-50 h-full w-full max-w-lg bg-white shadow-xl">
        <div className="flex h-full flex-col overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[color-mix(in_oklab,var(--foreground)_8%,transparent_92%)] px-6 py-4">
            <h2 className="text-lg font-semibold text-(--foreground)">
              Detalhes do Pedido
            </h2>
            <button
              onClick={onClose}
              className="rounded-lg p-1 text-[color-mix(in_oklab,var(--foreground)_50%,transparent_50%)] transition hover:bg-[color-mix(in_oklab,var(--foreground)_5%,transparent_95%)]"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Content - Scrollable */}
          <div className="flex-1 overflow-y-auto px-6 py-6">
            <div className="space-y-6 pb-4">
              {/* Order Info */}
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <p className="text-sm font-semibold text-(--foreground)">
                    Pedido #{order.id}
                  </p>
                  <span className="inline-flex rounded-full border border-[color-mix(in_oklab,var(--foreground)_20%,transparent_80%)] bg-[color-mix(in_oklab,var(--foreground)_3%,transparent_97%)] px-2 py-0.5 text-xs font-medium text-(--foreground)">
                    {orderStatusMapper.get(order.status)}
                  </span>
                </div>
                <p className="text-xs text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                  {new Date(order.createdAt).toLocaleDateString('pt-BR')} às {new Date(order.createdAt).toLocaleTimeString('pt-BR')}
                </p>
              </div>

              {/* Customer */}
              <div>
                <h3 className="mb-2 text-sm font-semibold text-(--foreground)">
                  Cliente
                </h3>
                <p className="text-sm text-(--foreground)">{order.user?.name}</p>
                <p className="text-sm text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                  {order.user?.email}
                </p>
              </div>

              {/* Order Items */}
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <svg
                    className="h-5 w-5 text-[color-mix(in_oklab,var(--foreground)_50%,transparent_50%)]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                    />
                  </svg>
                  <h3 className="text-sm font-semibold text-(--foreground)">
                    Itens do Pedido
                  </h3>
                </div>
                <div className="space-y-3">
                  {order.orderItems?.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start justify-between rounded-lg border border-[color-mix(in_oklab,var(--foreground)_8%,transparent_92%)] p-3"
                    >
                      <div className="flex-1">
                        <p className="text-sm font-medium text-(--foreground)">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                          {item.quantity}x {formatPrice(Number(item.product.price))}
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-(--foreground)">
                        {formatPrice(item.quantity * Number(item.product.price))}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Address */}
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <svg
                    className="h-5 w-5 text-[color-mix(in_oklab,var(--foreground)_50%,transparent_50%)]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <h3 className="text-sm font-semibold text-(--foreground)">
                    Endereço de Entrega
                  </h3>
                </div>
                <div className="space-y-1 text-sm text-(--foreground)">
                  <p>{order.deliveryAddress?.street}</p>
                  <p>
                    {order.deliveryAddress?.city}, {order.deliveryAddress?.state}
                  </p>
                  <p>CEP: {order.deliveryAddress?.zipCode}</p>
                </div>
              </div>

              {/* Payment */}
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <svg
                    className="h-5 w-5 text-[color-mix(in_oklab,var(--foreground)_50%,transparent_50%)]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                    />
                  </svg>
                  <h3 className="text-sm font-semibold text-(--foreground)">
                    Pagamento
                  </h3>
                </div>
                <p className="text-sm text-(--foreground)">
                  Cartão de crédito
                </p>
              </div>

              {/* Summary */}
              <div className="rounded-lg border border-[color-mix(in_oklab,var(--foreground)_8%,transparent_92%)] p-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                      Subtotal
                    </span>
                    <span className="text-(--foreground)">
                      {formatPrice(order.totalAmount)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                      Taxa de Entrega
                    </span>
                    <span className="text-(--foreground)">
                      {formatPrice(order.shippingCost)}
                    </span>
                  </div>
                  <div className="border-t border-[color-mix(in_oklab,var(--foreground)_8%,transparent_92%)] pt-2">
                    <div className="flex justify-between">
                      <span className="font-semibold text-(--foreground)">Total</span>
                      <span className="font-semibold text-(--foreground)">
                        {formatPrice(Number(order.totalAmount) + Number(order.shippingCost))}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Update Status */}
              <div>
                <h3 className="mb-3 text-sm font-semibold text-(--foreground)">
                  Atualizar Status
                </h3>
                <div className="flex gap-2">
                  <select
                    value={selectedStatus}
                    defaultValue={selectedStatus}
                    onChange={(e) =>
                      setSelectedStatus(Number(e.target.value))
                    }
                    className="flex-1 rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 text-sm text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
                  >
                    <option value={1}>Pendente</option>
                    <option value={2}>Preparando</option>
                    <option value={3}>Enviado</option>
                    <option value={4}>Entregue</option>
                    <option value={5}>Cancelado</option>
                  </select>
                  <button
                    onClick={handleSaveStatus}
                    className="rounded-lg bg-(--color-primary) px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-[color-mix(in_oklab,var(--color-primary)_85%,black_15%)]"
                  >
                    Salvar
                  </button>
                </div>
              </div>

              {error ? (
                <Error>{error}</Error>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
