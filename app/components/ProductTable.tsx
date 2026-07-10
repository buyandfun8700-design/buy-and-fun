"use client";

interface Product {
  _id: string;
  name: string;
  price: number;
  images: string[];
  category: string;
  stock: number;
  description: string;
}
interface Props {
  products: Product[];
  search: string;
  setSearch: (value: string) => void;
  editProduct: (item: Product) => void;
  deleteProduct: (id: string) => void;
}

export default function ProductTable({
  products,
  search,
  setSearch,
  editProduct,
  deleteProduct,
}: Props) {
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 mt-10">

      <div className="flex justify-between items-center mb-8">

        <h2 className="text-3xl font-bold">
          All Products
        </h2>

        <input
          className="border rounded-xl p-3 w-80"
          placeholder="Search Product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="text-left py-4">Image</th>
              <th className="text-left py-4">Name</th>
              <th className="text-left py-4">Category</th>
              <th className="text-left py-4">Price</th>
              <th className="text-left py-4">Stock</th>
              <th className="text-center py-4">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredProducts.map((item) => (

              <tr
                key={item._id}
                className="border-b hover:bg-gray-50"
              >

                <td className="py-4">

                  <img
                    src={item.images?.[0] || "/placeholder.png"}
                    alt={item.name}
                    className="h-20 w-20 rounded-xl object-cover"
                  />

                </td>

                <td className="font-semibold">
                  {item.name}
                </td>

                <td>{item.category}</td>

                <td>₹{item.price}</td>

                <td>{item.stock}</td>

                <td>

                  <div className="flex justify-center gap-3">

                    <button
                      onClick={() => editProduct(item)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteProduct(item._id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
                    >
                      Delete
                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}