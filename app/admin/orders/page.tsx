"use client";

import { useEffect, useState } from "react";

interface Order {
  _id: string;
  orderId: string;

  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
  };

  products: {
    name: string;
    image: string;
    quantity: number;
    price: number;
  }[];

  subtotal: number;
  shipping: number;
  gst: number;
  total: number;

  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;

  createdAt: string;
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadOrders() {
    try {
      const res = await fetch("/api/orders");
      const data = await res.json();
      setOrders(data);
    } finally {
      setLoading(false);
    }
  }

  async function updateOrder(
    id: string,
    field: "orderStatus" | "paymentStatus",
    value: string
  ) {
    await fetch(`/api/orders/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        [field]: value,
      }),
    });

    loadOrders();
  }

  async function deleteOrder(id: string) {
    if (!confirm("Delete this order?")) return;

    await fetch(`/api/orders/${id}`, {
      method: "DELETE",
    });

    loadOrders();
  }

  useEffect(() => {
    loadOrders();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-3xl font-bold">
        Loading Orders...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F6F2] py-10">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex justify-between items-center mb-10">

          <div>

            <h1 className="text-5xl font-black">
              Orders Management
            </h1>

            <p className="text-neutral-500 mt-2">
              Manage all customer orders
            </p>

          </div>

          <div className="text-right">

            <h2 className="text-4xl font-black">
              {orders.length}
            </h2>

            <p>Total Orders</p>

          </div>

        </div>

        <div className="space-y-8">

          {orders.map((order) => (

            <div
              key={order._id}
              className="bg-white rounded-3xl shadow-lg p-8"
            >

              <div className="flex justify-between items-center">

                <div>

                  <h2 className="text-2xl font-black">
                    {order.orderId}
                  </h2>

                  <p className="text-neutral-500 mt-2">
                    {new Date(
                      order.createdAt
                    ).toLocaleString()}
                  </p>

                </div>

                <div className="text-right">

                  <h2 className="text-3xl font-black">
                    ₹{order.total}
                  </h2>

                  <p className="text-green-600 font-bold">
                    {order.paymentStatus}
                  </p>

                </div>

              </div>

              <div className="grid lg:grid-cols-2 gap-10 mt-10">

                <div>

                  <h3 className="font-bold text-xl mb-5">
                    Customer Details
                  </h3>

                  <p><b>Name:</b> {order.customer.name}</p>

                  <p><b>Phone:</b> {order.customer.phone}</p>

                  <p><b>Email:</b> {order.customer.email}</p>

                  <p className="mt-3">
                    {order.customer.address}
                  </p>

                  <p>
                    {order.customer.city},{" "}
                    {order.customer.state}
                  </p>

                  <p>{order.customer.pincode}</p>

                </div>

                <div>

                  <h3 className="font-bold text-xl mb-5">
                    Ordered Products
                  </h3>

                  <div className="space-y-4">
                                      {order.products.map((product, index) => (

                    <div
                      key={index}
                      className="flex items-center gap-4 border rounded-2xl p-4"
                    >

                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-20 w-20 rounded-xl object-cover"
                      />

                      <div className="flex-1">

                        <h4 className="font-bold">
                          {product.name}
                        </h4>

                        <p className="text-neutral-500">
                          Qty : {product.quantity}
                        </p>

                        <p className="font-bold">
                          ₹{product.price}
                        </p>

                      </div>

                    </div>

                  ))}

                  </div>

                </div>

              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">

                <div>

                  <label className="block text-sm font-semibold mb-2">
                    Payment Method
                  </label>

                  <div className="border rounded-xl p-3 bg-gray-50">
                    {order.paymentMethod}
                  </div>

                </div>

                <div>

                  <label className="block text-sm font-semibold mb-2">
                    Payment Status
                  </label>

                  <select
                    value={order.paymentStatus}
                    onChange={(e) =>
                      updateOrder(
                        order._id,
                        "paymentStatus",
                        e.target.value
                      )
                    }
                    className="w-full border rounded-xl p-3"
                  >
                    <option>Pending</option>
                    <option>Paid</option>
                    <option>Failed</option>
                    <option>Refunded</option>
                  </select>

                </div>

                <div>

                  <label className="block text-sm font-semibold mb-2">
                    Order Status
                  </label>

                  <select
                    value={order.orderStatus}
                    onChange={(e) =>
                      updateOrder(
                        order._id,
                        "orderStatus",
                        e.target.value
                      )
                    }
                    className="w-full border rounded-xl p-3"
                  >
                    <option>Pending</option>
                    <option>Confirmed</option>
                    <option>Packed</option>
                    <option>Shipped</option>
                    <option>Delivered</option>
                    <option>Cancelled</option>
                  </select>

                </div>

                <div className="flex items-end">

                  <button
                    onClick={() => deleteOrder(order._id)}
                    className="w-full bg-red-600 hover:bg-red-700 text-white rounded-xl py-3 font-bold"
                  >
                    Delete Order
                  </button>

                </div>

              </div>

              <div className="grid md:grid-cols-4 gap-4 mt-8">

                <div className="bg-gray-100 rounded-xl p-4">
                  <p className="text-sm text-gray-500">
                    Subtotal
                  </p>
                  <p className="text-xl font-bold">
                    ₹{order.subtotal}
                  </p>
                </div>

                <div className="bg-gray-100 rounded-xl p-4">
                  <p className="text-sm text-gray-500">
                    GST
                  </p>
                  <p className="text-xl font-bold">
                    ₹{order.gst}
                  </p>
                </div>

                <div className="bg-gray-100 rounded-xl p-4">
                  <p className="text-sm text-gray-500">
                    Shipping
                  </p>
                  <p className="text-xl font-bold">
                    ₹{order.shipping}
                  </p>
                </div>

                <div className="bg-black text-white rounded-xl p-4">
                  <p className="text-sm opacity-80">
                    Grand Total
                  </p>
                  <p className="text-2xl font-black">
                    ₹{order.total}
                  </p>
                </div>

              </div>

            </div>

          ))}
                    {orders.length === 0 && (

            <div className="bg-white rounded-3xl shadow-lg p-20 text-center">

              <h2 className="text-3xl font-bold">
                No Orders Found
              </h2>

              <p className="text-neutral-500 mt-4">
                Orders placed by customers will appear here.
              </p>

            </div>

          )}

        </div>

      </div>

    </main>
  );
}