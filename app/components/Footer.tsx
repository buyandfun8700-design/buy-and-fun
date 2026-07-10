import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-24 pb-10">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-12">

          <div>

            <h2 className="text-4xl font-black tracking-[6px]">
              BUY AND FUN
            </h2>

            <p className="mt-6 text-neutral-400 leading-8">
              Premium ceramic mugs, tumblers,
              cups and homeware designed
              for modern living.
            </p>

          </div>

          <div>

            <h3 className="text-xl font-bold mb-6">
              Shop
            </h3>

            <div className="space-y-4">

              <Link href="/shop" className="block hover:text-neutral-300">
                All Products
              </Link>

              <Link href="/collections" className="block hover:text-neutral-300">
                Collections
              </Link>

              <Link href="/wholesale" className="block hover:text-neutral-300">
                Wholesale
              </Link>

            </div>

          </div>

          <div>

            <h3 className="text-xl font-bold mb-6">
              Company
            </h3>

            <div className="space-y-4">

              <Link href="/about" className="block hover:text-neutral-300">
                About
              </Link>

              <Link href="/contact" className="block hover:text-neutral-300">
                Contact
              </Link>

            </div>

          </div>

          <div>

            <h3 className="text-xl font-bold mb-6">
              Support
            </h3>

            <div className="space-y-4">

              <p>Email: support@buyandfun.in</p>

              <p>Mon - Sat</p>

              <p>10:00 AM - 7:00 PM</p>

            </div>

          </div>

        </div>

        <div className="border-t border-neutral-800 mt-16 pt-8 text-center text-neutral-500">

          © 2026 BUY AND FUN. All Rights Reserved.

        </div>

      </div>

    </footer>
  );
}