"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";

interface Props {
  _id: string;
  name: string;
  price: number;
  image: string;
}

export default function WishlistCard({
  _id,
  name,
  price,
  image,
}: Props) {
  const {
    wishlist,
    addToWishlist,
    removeFromWishlist,
  } = useWishlist();

  const active = wishlist.some(
    (item) => item._id === _id
  );

  function toggleWishlist() {
    if (active) {
      removeFromWishlist(_id);
    } else {
      addToWishlist({
        _id,
        name,
        price,
        image,
      });
    }
  }

  return (
    <div className="relative">

      <button
        onClick={toggleWishlist}
        className="absolute top-4 right-4 z-20 bg-white rounded-full h-12 w-12 shadow flex items-center justify-center"
      >
        <Heart
          size={22}
          fill={active ? "red" : "none"}
          color={active ? "red" : "black"}
        />
      </button>

      <Link href={`/product/${_id}`}>

        <img
          src={image}
          className="w-full h-80 object-cover rounded-3xl"
        />

        <h3 className="text-xl font-bold mt-5">
          {name}
        </h3>

        <p className="text-2xl font-black mt-2">
          ₹{price}
        </p>

      </Link>

    </div>
  );
}