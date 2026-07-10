"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

interface CartItem {
  _id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  increaseQty: (id: string) => void;
  decreaseQty: (id: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | null>(
  null
);

export function CartProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("cart");

    if (saved) {
      setCart(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );
  }, [cart]);

  function addToCart(item: CartItem) {
    setCart((prev) => {
      const exist = prev.find(
        (p) => p._id === item._id
      );

      if (exist) {
        return prev.map((p) =>
          p._id === item._id
            ? {
                ...p,
                quantity:
                  p.quantity + item.quantity,
              }
            : p
        );
      }

      return [...prev, item];
    });
  }

  function removeFromCart(id: string) {
    setCart((prev) =>
      prev.filter((p) => p._id !== id)
    );
  }

  function increaseQty(id: string) {
    setCart((prev) =>
      prev.map((p) =>
        p._id === id
          ? {
              ...p,
              quantity: p.quantity + 1,
            }
          : p
      )
    );
  }

  function decreaseQty(id: string) {
    setCart((prev) =>
      prev
        .map((p) =>
          p._id === id
            ? {
                ...p,
                quantity: p.quantity - 1,
              }
            : p
        )
        .filter((p) => p.quantity > 0)
    );
  }

  function clearCart() {
    setCart([]);
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
}