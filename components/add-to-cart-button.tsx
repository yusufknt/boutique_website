"use client";

import { useCart } from "@/context/cart-context";
import { Product } from "@/types/product";

export function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() => addToCart(product)}
      className="bg-[#024e82] px-3 py-2 text-xs font-semibold tracking-[0.4px] text-white uppercase transition hover:bg-[#013a62]"
    >
      Sepete Ekle
    </button>
  );
}
