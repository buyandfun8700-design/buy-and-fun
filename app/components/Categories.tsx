"use client";

import Link from "next/link";

const categories = [
  {
    title: "Ceramic Mugs",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900",
  },
  {
    title: "Coffee Cups",
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900",
  },
  {
    title: "Tumblers",
    image:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=900",
  },
];

export default function Categories() {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-black text-center">
          Shop By Category
        </h2>

        <p className="text-center text-neutral-500 mt-4 mb-16">
          Explore our premium collection
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {categories.map((item) => (

            <Link
              key={item.title}
              href="/shop"
              className="group"
            >

              <div className="overflow-hidden rounded-[32px]">

                <img
                  src={item.image}
                  alt={item.title}
                  className="h-[500px] w-full object-cover group-hover:scale-110 transition duration-700"
                />

              </div>

              <h3 className="text-3xl font-bold mt-6">
                {item.title}
              </h3>

            </Link>

          ))}

        </div>

      </div>

    </section>
  );
}