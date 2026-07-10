"use client";

import ImageUploader from "./ImageUploader";

interface Props {
  product: any;
  setProduct: any;
  loading: boolean;
  editingId: string;
  saveProduct: () => void;
}

export default function ProductForm({
  product,
  setProduct,
  loading,
  editingId,
  saveProduct,
}: Props) {
  return (
    <div className="bg-white rounded-3xl shadow-xl p-8">

      <h2 className="text-3xl font-bold mb-8">
        {editingId ? "Edit Product" : "Add Product"}
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        <input
          className="border rounded-xl p-4"
          placeholder="Product Name"
          value={product.name}
          onChange={(e) =>
            setProduct({
              ...product,
              name: e.target.value,
            })
          }
        />

        <input
          type="number"
          className="border rounded-xl p-4"
          placeholder="Price"
          value={product.price}
          onChange={(e) =>
            setProduct({
              ...product,
              price: e.target.value,
            })
          }
        />

        <input
          className="border rounded-xl p-4"
          placeholder="Category"
          value={product.category}
          onChange={(e) =>
            setProduct({
              ...product,
              category: e.target.value,
            })
          }
        />

        <input
          type="number"
          className="border rounded-xl p-4"
          placeholder="Stock"
          value={product.stock}
          onChange={(e) =>
            setProduct({
              ...product,
              stock: e.target.value,
            })
          }
        />

      </div>

      <div className="mt-6">

        <ImageUploader
          value={product.images}
          onChange={(images) =>
            setProduct({
              ...product,
              images,
            })
          }
        />

      </div>

      <textarea
        rows={5}
        className="border rounded-xl p-4 w-full mt-6"
        placeholder="Description"
        value={product.description}
        onChange={(e) =>
          setProduct({
            ...product,
            description: e.target.value,
          })
        }
      />

      <button
        onClick={saveProduct}
        disabled={loading}
        className="w-full bg-black text-white rounded-xl py-4 mt-6 text-lg font-bold"
      >
        {loading
          ? "Saving..."
          : editingId
          ? "Update Product"
          : "Add Product"}
      </button>

    </div>
  );
}