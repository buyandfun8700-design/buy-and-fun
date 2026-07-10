"use client";

import Link from "next/link";
import { useState } from "react";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

import {
  Menu,
  X,
  Search,
  Heart,
  ShoppingBag,
  User,
  LayoutDashboard,
} from "lucide-react";

export default function Navbar() {
  const { cart } = useCart();
  const { wishlist } = useWishlist();

  const [menuOpen, setMenuOpen] = useState(false);

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-neutral-200">

        <div className="max-w-7xl mx-auto h-20 flex items-center justify-between px-6">

          <Link
            href="/"
            className="text-3xl font-black tracking-[6px]"
          >
            BUY AND FUN
          </Link>

          <nav className="hidden lg:flex items-center gap-10 uppercase tracking-[2px] text-sm">

            <Link href="/">Home</Link>

            <Link href="/shop">
              Shop
            </Link>

            <Link href="/collections">
              Collections
            </Link>

            <Link href="/wholesale">
              Wholesale
            </Link>

            <Link href="/about">
              About
            </Link>

            <Link href="/contact">
              Contact
            </Link>

          </nav>

          <div className="flex items-center gap-5">

            <button>
              <Search size={21} />
            </button>

            <Link
              href="/wishlist"
              className="relative"
            >

              <Heart size={21} />

              {wishlist.length > 0 && (

                <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-red-600 text-white text-xs flex items-center justify-center">

                  {wishlist.length}

                </span>

              )}

            </Link>

            <Link
              href="/cart"
              className="relative"
            >

              <ShoppingBag size={21} />

              {totalItems > 0 && (

                <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-black text-white text-xs flex items-center justify-center">

                  {totalItems}

                </span>

              )}

            </Link>

            <Link href="/admin">

              <LayoutDashboard size={21} />

            </Link>

            <button>

              <User size={21} />

            </button>

            <button
              className="lg:hidden"
              onClick={() =>
                setMenuOpen(!menuOpen)
              }
            >

              {menuOpen ? (
                <X size={28} />
              ) : (
                <Menu size={28} />
              )}

            </button>

          </div>

        </div>

      </header>
            {menuOpen && (
        <div className="fixed top-20 left-0 right-0 bg-white z-40 shadow-xl lg:hidden">

          <div className="flex flex-col">

            <Link
              href="/"
              className="px-6 py-5 border-b"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>

            <Link
              href="/shop"
              className="px-6 py-5 border-b"
              onClick={() => setMenuOpen(false)}
            >
              Shop
            </Link>

            <Link
              href="/collections"
              className="px-6 py-5 border-b"
              onClick={() => setMenuOpen(false)}
            >
              Collections
            </Link>

            <Link
              href="/wishlist"
              className="px-6 py-5 border-b"
              onClick={() => setMenuOpen(false)}
            >
              Wishlist
            </Link>

            <Link
              href="/cart"
              className="px-6 py-5 border-b"
              onClick={() => setMenuOpen(false)}
            >
              Cart
            </Link>

            <Link
              href="/wholesale"
              className="px-6 py-5 border-b"
              onClick={() => setMenuOpen(false)}
            >
              Wholesale
            </Link>

            <Link
              href="/about"
              className="px-6 py-5 border-b"
              onClick={() => setMenuOpen(false)}
            >
              About
            </Link>

            <Link
              href="/contact"
              className="px-6 py-5 border-b"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </Link>

            <Link
              href="/admin"
              className="px-6 py-5"
              onClick={() => setMenuOpen(false)}
            >
              Admin
            </Link>

          </div>

        </div>
      )}

    </>
  );
}