import { OrderStatus } from "@/models/types/order";
import { Product } from "@/models/types/product";
import { getInstance } from "@/utils/instance";

export async function getProducts() {
  const instance = getInstance({ useToken: true });

  const { data } = await instance.get("/product/list").catch((error) => {
    throw error;
  });

  return data;
}

export async function getProductDetail(orderId: string) {
  const instance = getInstance({ useToken: true });

  const { data } = await instance.get(`/product/details/${orderId}`).catch((error) => {
    throw error;
  });

  return data;
}

// verificar o que dá para alterar
export async function updateProduct(params: Product) {
  const instance = getInstance({ useToken: true });

  await instance.put(`/product/${params.id}`, {
    name: params.name,
    description: params.description,
    price: params.price,
    quantity: params.quantity,
    imageUrl: params.imageUrl
  }).catch((error) => {
    throw error;
  });
}

export async function deleteProduct(params: { id: string }) {
  const instance = getInstance({ useToken: true });

  await instance.delete(`/product/${params.id}`).catch((error) => {
    throw error;
  });
}

export async function createProduct(params: Product) {
  const instance = getInstance({ useToken: true });

  await instance.post(`/product`, {
    name: params.name,
    description: params.description,
    price: params.price,
    quantity: params.quantity,
    imageUrl: params.image
  }).catch((error) => {
    throw error;
  });
}

export async function getProductBucket() {
  const instance = getInstance({ useToken: true });
  
  const { data } = await instance.get("/product/bucket").catch((error) => {
    throw error;
  });

  return data;
}
