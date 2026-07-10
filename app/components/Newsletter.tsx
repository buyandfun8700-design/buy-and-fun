export default function Newsletter() {
  return (
    <section className="py-28 bg-white">

      <div className="max-w-5xl mx-auto px-6">

        <div className="rounded-[40px] bg-black text-white text-center px-10 py-20">

          <p className="uppercase tracking-[5px] text-neutral-400">
            BUY AND FUN
          </p>

          <h2 className="text-5xl font-black mt-5">
            Join Our Newsletter
          </h2>

          <p className="mt-6 text-neutral-300 max-w-2xl mx-auto leading-8">
            Get exclusive offers, latest arrivals and premium ceramic
            collections delivered directly to your inbox.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center mt-12">

            <input
              type="email"
              placeholder="Enter your email"
              className="px-6 py-5 rounded-xl text-black w-full md:w-[420px] outline-none"
            />

            <button className="bg-white text-black px-10 py-5 rounded-xl font-bold hover:bg-neutral-200 transition">
              Subscribe
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}