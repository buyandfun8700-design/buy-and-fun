"use client";

import { useEffect, useState } from "react";
import ProductForm from "../components/ProductForm";
import ProductTable from "../components/ProductTable";

interface Product {
  _id: string;
  name: string;
  price: number;
  images: string[];
  category: string;
  stock: number;
  description: string;
}

export default function AdminPage() {
  const emptyProduct = {
    name: "",
    price: "",
    images: [],
    category: "",
    stock: "",
    description: "",
  };

  const [product, setProduct] = useState<any>(emptyProduct);
  const [products, setProducts] = useState<Product[]>([]);
  const [editingId, setEditingId] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadProducts() {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data);
  }

  useEffect(() => {
    loadProducts();
  }, []);

  async function saveProduct() {
    setLoading(true);

    const url = editingId
      ? `/api/products/${editingId}`
      : "/api/products";

    const method = editingId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...product,
        price: Number(product.price),
        stock: Number(product.stock),
      }),
    });

    const data = await res.json();

    if (res.ok || data.success) {
      alert(editingId ? "Product Updated" : "Product Added");

      setEditingId("");

      setProduct(emptyProduct);

      loadProducts();
    } else {
      alert(data.message);
    }

    setLoading(false);
  }

  async function deleteProduct(id: string) {
    if (!confirm("Delete Product?")) return;

    await fetch(`/api/products/${id}`, {
      method: "DELETE",
    });

    loadProducts();
  }

  function editProduct(item: Product) {
    setEditingId(item._id);

    setProduct({
      name: item.name,
      price: item.price,
      images: item.images || [],
      category: item.category,
      stock: item.stock,
      description: item.description,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <main className="min-h-screen bg-[#F8F6F2] py-12">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex justify-between items-center mb-10">

          <div>

            <h1 className="text-5xl font-black">
              BUY AND FUN ADMIN
            </h1>

            <p className="text-neutral-500 mt-2">
              Product Management Dashboard
            </p>

          </div>

          <div className="text-right">

            <h2 className="text-4xl font-black">
              {products.length}
            </h2>

            <p className="text-neutral-500">
              Products
            </p>

          </div>

        </div>
                <ProductForm
          product={product}
          setProduct={setProduct}
          loading={loading}
          editingId={editingId}
          saveProduct={saveProduct}
        />

        <ProductTable
          products={products}
          search={search}
          setSearch={setSearch}
          editProduct={editProduct}
          deleteProduct={deleteProduct}
        />

      </div>

    </main>
  );
}