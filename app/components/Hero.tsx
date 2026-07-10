"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative bg-[#F8F6F2] pt-32 pb-24 overflow-hidden">

      <div className="absolute top-20 left-20 w-72 h-72 rounded-full bg-stone-200 blur-3xl opacity-50"></div>

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-orange-100 blur-3xl opacity-40"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left */}

          <div>

            <span className="uppercase tracking-[6px] text-neutral-500 text-sm">
              BUY AND FUN • PREMIUM COLLECTION
            </span>

            <h1 className="mt-6 text-6xl lg:text-8xl font-black leading-none">
              Luxury
              <br />
              Ceramic
              <br />
              Living
            </h1>

            <p className="mt-8 text-xl text-neutral-600 leading-9 max-w-xl">
              Discover handcrafted ceramic mugs, tumblers,
              coffee cups and homeware designed for modern
              homes with timeless elegance.
            </p>

            <div className="flex gap-5 mt-12">

              <Link
                href="/shop"
                className="bg-black text-white px-10 py-5 rounded-xl text-lg hover:bg-neutral-800 transition"
              >
                Shop Now
              </Link>

              <Link
                href="/wholesale"
                className="border-2 border-black px-10 py-5 rounded-xl text-lg hover:bg-black hover:text-white transition"
              >
                Wholesale
              </Link>

            </div>

            <div className="grid grid-cols-3 gap-8 mt-20">

              <div>
                <h3 className="text-4xl font-black">5K+</h3>
                <p className="text-neutral-500 mt-2">
                  Happy Customers
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-black">250+</h3>
                <p className="text-neutral-500 mt-2">
                  Premium Products
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-black">4.9★</h3>
                <p className="text-neutral-500 mt-2">
                  Customer Rating
                </p>
              </div>

            </div>

          </div>

          {/* Right */}

          <div className="relative">

            <div className="absolute -top-10 -left-10 w-52 h-52 bg-white rounded-3xl shadow-2xl p-5 z-20">

              <img
                src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400"
                className="rounded-2xl h-full w-full object-cover"
                alt=""
              />

            </div>

            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200"
              alt="Hero"
              className="rounded-[50px] h-[760px] w-full object-cover shadow-2xl"
            />

            <div className="absolute bottom-10 -right-10 bg-white rounded-3xl shadow-xl p-8">

              <h3 className="font-bold text-2xl">
                Premium Quality
              </h3>

              <p className="text-neutral-500 mt-2">
                Handmade Ceramic Collection
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}