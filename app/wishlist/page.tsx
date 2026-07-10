"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";
import { useWishlist } from "../context/WishlistContext";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist();

  return (
    <>
      <Navbar />

      <main className="pt-36 pb-24 bg-[#F8F6F2] min-h-screen">

        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-5xl font-black mb-16">
            My Wishlist
          </h1>

          {wishlist.length === 0 ? (
            <div className="bg-white rounded-3xl p-20 text-center shadow">

              <h2 className="text-3xl font-bold">
                Wishlist Is Empty
              </h2>

              <Link
                href="/shop"
                className="inline-block mt-8 bg-black text-white px-8 py-4 rounded-xl"
              >
                Continue Shopping
              </Link>

            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

              {wishlist.map((item: any) => (

                <div
                  key={item._id}
                  className="bg-white rounded-3xl overflow-hidden shadow-lg"
                >

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-72 object-cover"
                  />

                  <div className="p-6">

                    <h2 className="text-xl font-bold">
                      {item.name}
                    </h2>

                    <p className="text-2xl font-black mt-4">
                      ₹{item.price}
                    </p>

                    <Link
                      href={`/product/${item._id}`}
                      className="block w-full bg-black text-white text-center py-3 rounded-xl mt-6"
                    >
                      View Product
                    </Link>

                    <button
                      onClick={() =>
                        removeFromWishlist(item._id)
                      }
                      className="w-full border border-red-600 text-red-600 py-3 rounded-xl mt-3"
                    >
                      Remove
                    </button>

                  </div>

                </div>

              ))}

            </div>
          )}

        </div>

      </main>

      <Footer />

    </>
  );
}