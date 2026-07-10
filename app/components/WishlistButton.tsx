"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";

interface Props {
  _id: string;
  name: string;
  price: number;
  image: string;
}

export default function WishlistButton({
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
    <button
      type="button"
      onClick={toggleWishlist}
      className="h-12 w-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-110 transition"
    >
      <Heart
        size={22}
        fill={active ? "red" : "none"}
        color={active ? "red" : "black"}
      />
    </button>
  );
}