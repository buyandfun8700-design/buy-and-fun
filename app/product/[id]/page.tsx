"use client";

import { useCart } from "../../context/CartContext";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

interface Product {
  _id: string;
  name: string;
  price: number;
  images: string[];
  description: string;
  category: string;
  stock: number;
}

export default function ProductPage() {
  const { id } = useParams();

  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);

  const [loading, setLoading] = useState(true);

  const [selectedImage, setSelectedImage] = useState("");

  const [qty, setQty] = useState(1);

  useEffect(() => {
    async function loadProduct() {
      const res = await fetch("/api/products");

      const data = await res.json();

      const found = data.find(
        (item: Product) => item._id === id
      );

      if (found) {
        setProduct(found);

        setSelectedImage(found.images?.[0] || "");
      }

      setLoading(false);
    }

    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <>
        <Navbar />

        <div className="pt-40 text-center text-3xl">
          Loading...
        </div>
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Navbar />

        <div className="pt-40 text-center text-3xl">
          Product Not Found
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="pt-36 pb-24 bg-[#F8F6F2]">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-20">

            <div>

              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-[650px] rounded-[35px] object-cover shadow-xl"
              />

              <div className="grid grid-cols-4 gap-4 mt-6">

                {product.images.map((img, index) => (

                  <img
                    key={index}
                    src={img}
                    onClick={() =>
                      setSelectedImage(img)
                    }
                    className={`cursor-pointer rounded-xl h-28 w-full object-cover border-2 ${
                      selectedImage === img
                        ? "border-black"
                        : "border-transparent"
                    }`}
                  />

                ))}

              </div>

            </div>

            <div>

              <span className="bg-black text-white px-5 py-2 rounded-full text-sm">

                {product.category}

              </span>

              <h1 className="text-6xl font-black mt-8">

                {product.name}

              </h1>

              <h2 className="text-5xl font-black mt-8">

                ₹{product.price}

              </h2>

              <p className="mt-10 text-lg leading-8 text-neutral-600">

                {product.description}

              </p>

              <div className="mt-10">

                <span className="text-green-600 font-bold text-xl">

                  In Stock ({product.stock})

                </span>

              </div>

              <div className="flex items-center gap-5 mt-12">

                <button
                  onClick={() =>
                    qty > 1 && setQty(qty - 1)
                  }
                  className="h-12 w-12 rounded-xl bg-black text-white text-xl"
                >
                  -
                </button>

                <span className="text-2xl font-bold">

                  {qty}

                </span>

                <button
                  onClick={() => setQty(qty + 1)}
                  className="h-12 w-12 rounded-xl bg-black text-white text-xl"
                >
                  +
                </button>

              </div>
                            <div className="flex gap-5 mt-12">

                <button
                  onClick={() =>
                    addToCart({
                      _id: product._id,
                      name: product.name,
                      price: product.price,
                      image: selectedImage,
                      quantity: qty,
                    })
                  }
                  className="flex-1 bg-black text-white py-5 rounded-xl text-lg font-bold hover:bg-neutral-800 transition"
                >
                  Add To Cart
                </button>

                <button
                  className="flex-1 border-2 border-black py-5 rounded-xl text-lg font-bold hover:bg-black hover:text-white transition"
                >
                  Buy Now
                </button>

              </div>

              <div className="mt-16 border-t pt-10">

                <div className="grid grid-cols-2 gap-6">

                  <div className="bg-white rounded-2xl p-6 shadow">

                    <h3 className="font-bold text-lg">
                      Premium Quality
                    </h3>

                    <p className="text-neutral-500 mt-2">
                      High-quality ceramic with premium finish.
                    </p>

                  </div>

                  <div className="bg-white rounded-2xl p-6 shadow">

                    <h3 className="font-bold text-lg">
                      Secure Packaging
                    </h3>

                    <p className="text-neutral-500 mt-2">
                      Bubble wrapped for safe delivery.
                    </p>

                  </div>

                  <div className="bg-white rounded-2xl p-6 shadow">

                    <h3 className="font-bold text-lg">
                      Fast Shipping
                    </h3>

                    <p className="text-neutral-500 mt-2">
                      Dispatch within 24–48 hours.
                    </p>

                  </div>

                  <div className="bg-white rounded-2xl p-6 shadow">

                    <h3 className="font-bold text-lg">
                      Easy Returns
                    </h3>

                    <p className="text-neutral-500 mt-2">
                      Hassle-free replacement for damaged products.
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </main>

      <Footer />

    </>
  );
}