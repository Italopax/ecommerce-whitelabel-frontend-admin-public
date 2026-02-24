export type Product = {
  id?: string;
  name: string;
  description: string;
  price: string;
  quantity: number;
  imageUrl?: string;
  image?: File | null;
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string;
};
