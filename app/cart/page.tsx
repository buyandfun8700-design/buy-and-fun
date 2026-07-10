"use client";

import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty,
  } = useCart();

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shipping = subtotal > 999 ? 0 : 99;

  const gst = Math.round(subtotal * 0.18);

  const total = subtotal + shipping + gst;

  return (
    <>
      <Navbar />

      <main className="pt-36 pb-24 bg-[#F8F6F2] min-h-screen">

        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-5xl font-black mb-16">
            Shopping Cart
          </h1>

          {cart.length === 0 ? (
            <div className="bg-white rounded-3xl p-20 text-center shadow">

              <h2 className="text-3xl font-bold">
                Your Cart Is Empty
              </h2>

            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-10">

              <div className="lg:col-span-2 space-y-6">

                {cart.map((item) => (

                  <div
                    key={item._id}
                    className="bg-white rounded-3xl p-6 flex gap-6 items-center shadow"
                  >

                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-32 w-32 rounded-2xl object-cover"
                    />

                    <div className="flex-1">

                      <h2 className="text-2xl font-bold">
                        {item.name}
                      </h2>

                      <p className="mt-2 text-neutral-500">
                        ₹{item.price}
                      </p>

                      <div className="flex items-center gap-3 mt-6">

                        <button
                          onClick={() =>
                            decreaseQty(item._id)
                          }
                          className="h-10 w-10 rounded-lg bg-black text-white"
                        >
                          -
                        </button>

                        <span className="text-xl font-bold">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            increaseQty(item._id)
                          }
                          className="h-10 w-10 rounded-lg bg-black text-white"
                        >
                          +
                        </button>

                      </div>

                    </div>

                    <button
                      onClick={() =>
                        removeFromCart(item._id)
                      }
                      className="text-red-600 font-bold"
                    >
                      Remove
                    </button>

                  </div>

                ))}

              </div>

              <div className="bg-white rounded-3xl p-8 shadow h-fit">

                <h2 className="text-3xl font-black mb-8">
                  Order Summary
                </h2>

                <div className="flex justify-between mb-5">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>

                <div className="flex justify-between mb-5">
                  <span>GST (18%)</span>
                  <span>₹{gst}</span>
                </div>

                <div className="flex justify-between mb-8">
                  <span>Shipping</span>
                  <span>
                    {shipping === 0 ? "FREE" : `₹${shipping}`}
                  </span>
                </div>

                <hr />

                <div className="flex justify-between text-3xl font-black mt-8">

                  <span>Total</span>

                  <span>₹{total}</span>

                </div>

                <Link
  href="/checkout"
  className="block w-full bg-black text-white rounded-xl py-5 mt-10 text-lg font-bold text-center hover:bg-neutral-800 transition"
>
  Proceed To Checkout
</Link>

              </div>

            </div>
          )}

        </div>

      </main>

      <Footer />
    </>
  );
}