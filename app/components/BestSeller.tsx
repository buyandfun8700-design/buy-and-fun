"use client";

import Image from "next/image";

const products = [
  {
    name: "Luxury Panda Mug",
    price: "₹599",
    image: "/hero-mug.png",
  },
  {
    name: "Modern Coffee Mug",
    price: "₹649",
    image: "/hero-mug.png",
  },
  {
    name: "Premium Gift Mug",
    price: "₹699",
    image: "/hero-mug.png",
  },
  {
    name: "Minimal Ceramic Mug",
    price: "₹749",
    image: "/hero-mug.png",
  },
];

export default function BestSeller() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="text-center mb-16">
        <p className="uppercase tracking-[6px] text-gray-500">
          BUY AND FUN
        </p>

        <h2 className="text-5xl font-bold mt-4">
          Best Seller Collection
        </h2>

        <p className="text-gray-600 mt-5">
          Discover our most loved ceramic mugs.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((item, index) => (
          <div
            key={index}
            className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
          >
            <div className="overflow-hidden">
              <Image
                src={item.image}
                alt={item.name}
                width={600}
                height={600}
                className="w-full h-72 object-cover group-hover:scale-110 transition duration-700"
              />
            </div>

            <div className="p-6">
              <h3 className="text-xl font-semibold">
                {item.name}
              </h3>

              <p className="mt-2 text-2xl font-bold">
                {item.price}
              </p>

              <button className="mt-6 w-full bg-black text-white py-3 rounded-full hover:bg-neutral-800 transition">
                Add To Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}