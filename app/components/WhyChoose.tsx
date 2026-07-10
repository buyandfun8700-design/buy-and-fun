export default function WhyChoose() {
  const features = [
    {
      title: "Premium Ceramic",
      desc: "Crafted using high-quality ceramic with premium finish.",
    },
    {
      title: "Fast Shipping",
      desc: "Quick and secure delivery across India.",
    },
    {
      title: "Premium Packaging",
      desc: "Luxury packaging perfect for gifting.",
    },
    {
      title: "Trusted Brand",
      desc: "Thousands of happy customers trust BUY AND FUN.",
    },
  ];

  return (
    <section className="py-28 bg-[#F8F6F2]">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-black text-center">
          Why BUY AND FUN
        </h2>

        <p className="text-center text-neutral-500 mt-5 mb-16">
          Experience premium quality with every order.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item) => (

            <div
              key={item.title}
              className="bg-white rounded-3xl p-10 shadow-sm hover:shadow-xl transition"
            >
              <div className="w-16 h-16 rounded-full bg-black text-white flex items-center justify-center text-2xl mb-8">
                ✓
              </div>

              <h3 className="text-2xl font-bold">
                {item.title}
              </h3>

              <p className="mt-5 text-neutral-600 leading-8">
                {item.desc}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}