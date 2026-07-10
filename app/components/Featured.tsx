"use client";

import Image from "next/image";

export default function Featured() {
  const products = [
    {
      title: "Luxury Coffee Mug",
      image: "/hero-mug.png",
    },
    {
      title: "Modern Ceramic Mug",
      image: "/hero-mug.png",
    },
    {
      title: "Minimal Ceramic Cup",
      image: "/hero-mug.png",
    },
    {
      title: "Premium Gift Mug",
      image: "/hero-mug.png",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="text-center mb-14">
        <p className="uppercase tracking-[6px] text-gray-500">
          BUY AND FUN
        </p>

        <h2 className="text-5xl font-bold mt-4">
          Featured Collection
        </h2>

        <p className="text-gray-600 mt-5">
          Premium handcrafted ceramic mugs for modern homes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((item, index) => (
          <div
            key={index}
            className="rounded-3xl overflow-hidden bg-white shadow hover:shadow-xl transition-all duration-300"
          >
            <Image
              src={item.image}
              alt={item.title}
              width={500}
              height={500}
              className="w-full h-72 object-cover"
            />

            <div className="p-6">
              <h3 className="text-xl font-semibold">
                {item.title}
              </h3>

              <button className="mt-5 w-full bg-black text-white py-3 rounded-full hover:bg-gray-800 transition">
                View Product
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}