import { Product } from "./product";
import { User } from "./user";

export enum OrderStatus {
  PENDING = 1,
  PROCESSING = 2,
  SHIPPED = 3,
  DELIVERED = 4,
  CANCELLED = 5,
}

export const orderStatusMapper = new Map<OrderStatus, string>([
  [OrderStatus.PENDING, "Pendente"],
  [OrderStatus.PROCESSING, "Preparando"],
  [OrderStatus.SHIPPED, "Enviado"],
  [OrderStatus.DELIVERED, "Entregue"],
  [OrderStatus.CANCELLED, "Cancelado"],
]);

export type OrderItems = {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  unitPrice: string;
  product: Product;
};

export type Order = {
  id: string;
  userId: string;
  status: OrderStatus;
  totalAmount: number;
  deliveryAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  shippingCost: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
  orderItems: OrderItems[],
  user: User;
};