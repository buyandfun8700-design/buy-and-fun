import Image from "next/image";

export default function AboutBrand() {
  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">

        <div className="relative">
          <div className="absolute -inset-6 rounded-[40px] bg-[#F5EFE7]"></div>

          <Image
            src="/hero-mug.png"
            alt="BUY AND FUN"
            width={700}
            height={700}
            className="relative rounded-[40px] object-cover shadow-2xl"
          />
        </div>

        <div>

          <p className="uppercase tracking-[6px] text-gray-500">
            ABOUT BUY AND FUN
          </p>

          <h2 className="text-6xl font-bold mt-5 leading-tight">
            Luxury Ceramic
            <br />
            Crafted For
            <br />
            Everyday Living
          </h2>

          <p className="mt-8 text-lg text-gray-600 leading-9">
            BUY AND FUN creates premium ceramic mugs inspired by
            modern interiors and timeless craftsmanship.
          </p>

          <p className="mt-6 text-lg text-gray-600 leading-9">
            Every piece is designed to transform everyday coffee moments
            into a luxury lifestyle experience.
          </p>

          <button className="mt-12 bg-black text-white px-10 py-4 rounded-full hover:scale-105 transition">
            Explore Collection
          </button>

        </div>

      </div>
    </section>
  );
}