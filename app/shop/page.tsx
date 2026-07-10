import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FeaturedProducts from "../components/FeaturedProducts";

export default function ShopPage() {
  return (
    <>
      <Navbar />

      <main className="pt-32 pb-24 bg-white min-h-screen">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <p className="uppercase tracking-[5px] text-neutral-500">
              BUY AND FUN
            </p>

            <h1 className="text-6xl font-black mt-4">
              Shop Collection
            </h1>

            <p className="text-neutral-500 mt-6 text-lg">
              Explore our premium ceramic mugs, tumblers and homeware.
            </p>

          </div>

        </div>

        <FeaturedProducts />

      </main>

      <Footer />
    </>
  );
}