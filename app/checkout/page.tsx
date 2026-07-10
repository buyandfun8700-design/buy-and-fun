"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { useCart } from "../context/CartContext";

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();

  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shipping = subtotal >= 999 ? 0 : 99;

  const gst = Math.round(subtotal * 0.18);

  const total = subtotal + shipping + gst;

  async function placeOrder() {
    if (
      !customer.name ||
      !customer.phone ||
      !customer.address ||
      !customer.city ||
      !customer.state ||
      !customer.pincode
    ) {
      alert("Please fill all required fields.");
      return;
    }

    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/orders", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          customer,

          products: cart.map((item) => ({
            productId: item._id,
            name: item.name,
            image: item.image,
            price: item.price,
            quantity: item.quantity,
          })),

          subtotal,
          shipping,
          gst,
          total,

          paymentMethod: "COD",
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(
          data.message || "Order failed"
        );
      }

      clearCart();

      alert(
        `Order Placed Successfully!\n\nOrder ID: ${data.order.orderId}`
      );

      router.push("/");

    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F8F6F2] pt-36 pb-24">

        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-6xl font-black mb-14">
            Checkout
          </h1>

          <div className="grid lg:grid-cols-2 gap-14">

            <div className="bg-white rounded-[35px] shadow p-10">

              <h2 className="text-3xl font-black mb-8">
                Billing Details
              </h2>

              <div className="space-y-5">

                <input
                  className="w-full border rounded-xl p-4"
                  placeholder="Full Name"
                  value={customer.name}
                  onChange={(e) =>
                    setCustomer({
                      ...customer,
                      name: e.target.value,
                    })
                  }
                />

                <input
                  className="w-full border rounded-xl p-4"
                  placeholder="Email"
                  value={customer.email}
                  onChange={(e) =>
                    setCustomer({
                      ...customer,
                      email: e.target.value,
                    })
                  }
                />

                <input
                  className="w-full border rounded-xl p-4"
                  placeholder="Phone Number"
                  value={customer.phone}
                  onChange={(e) =>
                    setCustomer({
                      ...customer,
                      phone: e.target.value,
                    })
                  }
                />

                <textarea
                  rows={4}
                  className="w-full border rounded-xl p-4"
                  placeholder="Full Address"
                  value={customer.address}
                  onChange={(e) =>
                    setCustomer({
                      ...customer,
                      address: e.target.value,
                    })
                  }
                />

                <div className="grid grid-cols-2 gap-4">

                  <input
                    className="border rounded-xl p-4"
                    placeholder="City"
                    value={customer.city}
                    onChange={(e) =>
                      setCustomer({
                        ...customer,
                        city: e.target.value,
                      })
                    }
                  />

                  <input
                    className="border rounded-xl p-4"
                    placeholder="State"
                    value={customer.state}
                    onChange={(e) =>
                      setCustomer({
                        ...customer,
                        state: e.target.value,
                      })
                    }
                  />

                </div>

                <input
                  className="w-full border rounded-xl p-4"
                  placeholder="Pincode"
                  value={customer.pincode}
                  onChange={(e) =>
                    setCustomer({
                      ...customer,
                      pincode: e.target.value,
                    })
                  }
                />

              </div>

            </div>

            <div>

              <div className="bg-white rounded-[35px] shadow p-10 sticky top-28">

                <h2 className="text-3xl font-black mb-8">
                  Order Summary
                </h2>

                <div className="space-y-5 max-h-[350px] overflow-y-auto">

                  {cart.map((item) => (
                    <div
                      key={item._id}
                      className="flex items-center gap-4"
                    >
                      <img
                        src={item.image}
                        className="h-20 w-20 rounded-xl object-cover"
                        alt={item.name}
                      />

                      <div className="flex-1">
                        <h3 className="font-bold">
                          {item.name}
                        </h3>

                        <p className="text-sm text-neutral-500">
                          Qty : {item.quantity}
                        </p>
                      </div>

                      <span className="font-bold">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  ))}
                                  </div>

                <div className="border-t mt-8 pt-8 space-y-4">

                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>GST (18%)</span>
                    <span>₹{gst}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>
                      {shipping === 0 ? "FREE" : `₹${shipping}`}
                    </span>
                  </div>

                  <hr />

                  <div className="flex justify-between text-3xl font-black">

                    <span>Total</span>

                    <span>₹{total}</span>

                  </div>

                </div>

                <button
                  onClick={placeOrder}
                  disabled={loading}
                  className="w-full mt-10 bg-black text-white py-5 rounded-full text-lg font-bold hover:bg-neutral-800 transition disabled:opacity-50"
                >
                  {loading ? "Placing Order..." : "Place Order"}
                </button>

                <Link
                  href="/cart"
                  className="block text-center mt-5 border border-black py-5 rounded-full hover:bg-black hover:text-white transition"
                >
                  Back To Cart
                </Link>

              </div>

            </div>

          </div>

        </div>

      </main>

      <Footer />

    </>
  );
}