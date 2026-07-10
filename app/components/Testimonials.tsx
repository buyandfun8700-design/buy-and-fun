const reviews = [
  {
    name: "Aarav Sharma",
    review:
      "Excellent ceramic quality. Packaging was premium and delivery was super fast.",
  },
  {
    name: "Priya Verma",
    review:
      "The mug looks even better in real life. Highly recommended.",
  },
  {
    name: "Rahul Singh",
    review:
      "Beautiful design and amazing finish. Will definitely order again.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-28 bg-[#F8F6F2]">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-black text-center">
          Loved By Customers
        </h2>

        <p className="text-center text-neutral-500 mt-5 mb-16">
          Thousands of happy customers across India.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((item) => (

            <div
              key={item.name}
              className="bg-white rounded-3xl p-10 shadow hover:shadow-xl transition"
            >

              <div className="text-yellow-500 text-2xl">
                ★★★★★
              </div>

              <p className="mt-6 text-neutral-600 leading-8">
                "{item.review}"
              </p>

              <h3 className="mt-8 font-bold text-xl">
                {item.name}
              </h3>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}