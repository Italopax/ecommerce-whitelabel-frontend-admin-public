import { OrderStatus } from "@/models/types/order";
import { getInstance } from "@/utils/instance";

export async function getOrders() {
  const instance = getInstance({ useToken: true });

  const { data } = await instance.get("/order/list").catch((error) => {
    throw error;
  });

  return data;
}

export async function getOrderDetail(orderId: string) {
  const instance = getInstance({ useToken: true });

  const { data } = await instance.get(`/order/details/${orderId}`).catch((error) => {
    throw error;
  });

  return data;
}

export async function updateOrder(params: { id: string, status: OrderStatus }) {
  const instance = getInstance({ useToken: true });

  await instance.put(`/order/${params.id}`, {
    status: params.status,
  }).catch((error) => {
    throw error;
  });
}
