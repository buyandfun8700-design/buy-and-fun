"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import WishlistButton from "./WishlistButton";

interface Product {
  _id: string;
  name: string;
  price: number;
  images: string[];
}

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      const res = await fetch("/api/products");
      const data = await res.json();

      setProducts(data);
      setLoading(false);
    }

    loadProducts();
  }, []);

  if (loading) {
    return (
      <section className="py-24 text-center text-2xl">
        Loading...
      </section>
    );
  }

  return (
    <section className="bg-white py-24">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-black text-center">
          Best Sellers
        </h2>

        <p className="text-center text-neutral-500 mt-4 mb-14">
          Premium Ceramic Collection
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {products.map((product) => (

            <div
              key={product._id}
              className="relative"
            >

              <div className="absolute top-4 right-4 z-20">

                <WishlistButton
                  _id={product._id}
                  name={product.name}
                  price={product.price}
                  image={product.images?.[0] || ""}
                />

              </div>

              <Link href={`/product/${product._id}`}>

                <div className="bg-[#F8F6F2] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition">

                  <img
                    src={product.images?.[0] || ""}
                    alt={product.name}
                    className="w-full h-80 object-cover"
                  />

                  <div className="p-6">

                    <h3 className="text-xl font-bold line-clamp-2">
                      {product.name}
                    </h3>

                    <p className="mt-4 text-2xl font-black">
                      ₹{product.price}
                    </p>

                  </div>

                </div>

              </Link>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}