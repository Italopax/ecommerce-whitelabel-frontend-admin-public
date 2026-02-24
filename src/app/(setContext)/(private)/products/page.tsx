"use client";

import { useEffect, useState } from "react";
import ProductModal from "@/components/products/ProductModal";
import DeleteProductModal from "@/components/products/DeleteProductModal";
import ProductCard from "@/components/products/ProductCard";
import { Product } from "@/models/types/product";
import { createProduct, deleteProduct, getProductBucket, getProducts, updateProduct } from "@/services/product";
import { uploadImage } from "@/services/shared";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);

  const [searchQuery, setSearchQuery] = useState("");

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [errorToCreate, setErrorToCreate] = useState<string | null>(null);
  const [errorToUpdate, setErrorToUpdate] = useState<string | null>(null);
  const [errorToDelete, setErrorToDelete] = useState<string | null>(null);

  const [changeImage, setChangeImage] = useState(false);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  async function handleCreateProduct(productData: Product) {
    setErrorToCreate(null);

    const newProduct: Product = {
      name: productData.name,
      description: productData.description,
      price: productData.price,
      quantity: productData.quantity,
      image: null,
    };

    let bucketData;
    if (productData.image instanceof File) {
      bucketData = await getProductBucket();
      await uploadImage(bucketData.signedUrl, productData.image);
    }

    await createProduct({
      ...newProduct,
      image: bucketData ? bucketData.path : null,
    }).catch((error) => {
      setErrorToCreate(error.response?.data?.message || "Erro ao criar produto");
      return;
    });

    const productList = await getProducts();
    setProducts(productList);
 
    setIsCreateModalOpen(false);
  }

  async function handleEditProduct(productData: Product) {
    if (!selectedProduct) return;

    setErrorToUpdate(null);

    const newProductData: Product = {
      id: selectedProduct.id,
      name: productData.name,
      description: productData.description,
      price: productData.price,
      quantity: productData.quantity,
      image: null,
    };

    let bucketData;
    if (changeImage && productData.image instanceof File) {
      bucketData = await getProductBucket();
      await uploadImage(bucketData.signedUrl, productData.image);
    }

    await updateProduct({
      ...newProductData,
      imageUrl: bucketData ? bucketData.path : null,
    }).catch((error) => {
      setErrorToUpdate(error.response?.data?.message || "Erro ao atualizar produto");
      return;
    });

    const productList = await getProducts();
    setProducts(productList);

    setIsEditModalOpen(false);
    setSelectedProduct(null);
  }

  async function handleDeleteProduct() {
    if (!selectedProduct) return;

    setErrorToDelete(null);

    await deleteProduct({ id: selectedProduct.id! })
      .catch((error) => {
        setErrorToDelete(error.response?.data?.message || "Erro ao deletar produto");
        return;
      });

    const productList = await getProducts();
    setProducts(productList);

    setIsDeleteModalOpen(false);
    setSelectedProduct(null);
  }

  function openEditModal(product: Product) {
    setSelectedProduct(product);
    setIsEditModalOpen(true);
  }

  function openDeleteModal(product: Product) {
    setSelectedProduct(product);
    setIsDeleteModalOpen(true);
  }

  useEffect(() => {
    async function fetchProducts() {
      const productList = await getProducts();

      setProducts(productList);
    }

    fetchProducts();
  }, []);

  return (
    <div className="flex-1 overflow-y-auto bg-(--background)">
      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Header */}
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-(--foreground)">
              Produtos
            </h1>
            <p className="mt-1 text-sm text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
              Gerencie o catálogo de produtos da sua loja
            </p>
          </div>
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-(--color-primary) px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[color-mix(in_oklab,var(--color-primary)_85%,black_15%)]"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Novo Produto
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <svg className="h-5 w-5 text-[color-mix(in_oklab,var(--foreground)_40%,transparent_60%)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar produtos..."
              className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-10 py-2.5 text-sm text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
            />
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onEdit={() => openEditModal(product)}
              onDelete={() => openDeleteModal(product)}
            />
          ))}
        </div>

        {/* Modals */}
        {isCreateModalOpen && (
          <ProductModal
            mode="create"
            onClose={() => setIsCreateModalOpen(false)}
            onSubmit={handleCreateProduct}
            error={errorToCreate}
          />
        )}

        {isEditModalOpen && selectedProduct && (
          <ProductModal
            mode="edit"
            product={selectedProduct}
            onClose={() => {
              setIsEditModalOpen(false);
              setSelectedProduct(null);
            }}
            onSubmit={handleEditProduct}
            error={errorToUpdate}
            setChangeImage={setChangeImage}
          />
        )}

        {isDeleteModalOpen && selectedProduct && (
          <DeleteProductModal
            productName={selectedProduct.name}
            onClose={() => {
              setIsDeleteModalOpen(false);
              setSelectedProduct(null);
            }}
            onConfirm={handleDeleteProduct}
            error={errorToDelete}
          />
        )}
      </div>
    </div>
  );
}
