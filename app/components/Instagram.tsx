const images = [
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600",
  "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600",
  "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=600",
  "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=600",
  "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600",
];

export default function Instagram() {
  return (
    <section className="py-28 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-black text-center">
          Follow @BUYANDFUN
        </h2>

        <p className="text-center text-neutral-500 mt-5 mb-16">
          Inspiration from our premium ceramic collection.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

          {images.map((img, index) => (

            <img
              key={index}
              src={img}
              alt=""
              className="rounded-3xl h-80 w-full object-cover hover:scale-105 transition duration-500"
            />

          ))}

        </div>

      </div>

    </section>
  );
}