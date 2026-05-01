"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/cart-context";

export default function CartPage() {
  const { items, subtotal, increaseQty, decreaseQty, removeFromCart } = useCart();

  return (
    <div className="space-y-10">
      <div className="bg-[#f5f5f5] py-12 text-center">
        <h1 className="text-4xl font-bold text-[#1d1d1d]">Alisveris Sepeti</h1>
        <p className="mt-3 text-[#555]">BK-Butik secimlerini kontrol et ve odemeye gec.</p>
      </div>

      {items.length === 0 ? (
        <div className="border border-dashed border-neutral-300 p-10 text-center">
          <p className="text-neutral-600">Sepetin su anda bos gorunuyor.</p>
          <Link href="/products" className="mt-4 inline-block text-sm font-semibold text-[#024e82] underline">
            Alisverise Basla
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="space-y-4">
            {items.map((item) => (
              <article
                key={item.product.id}
                className="flex flex-col gap-4 border border-neutral-200 p-4 md:flex-row"
              >
                <div className="relative h-32 w-full overflow-hidden bg-neutral-100 md:w-28">
                  <Image
                    src={item.product.image}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    sizes="112px"
                  />
                </div>

                <div className="flex flex-1 items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-[#1d1d1d]">{item.product.name}</p>
                    <p className="text-sm text-[#024e82]">{item.product.price} TL</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      className="border border-neutral-300 px-3 py-1"
                      onClick={() => decreaseQty(item.product.id)}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      className="border border-neutral-300 px-3 py-1"
                      onClick={() => increaseQty(item.product.id)}
                    >
                      +
                    </button>
                    <button
                      className="ml-3 text-sm text-red-600"
                      onClick={() => removeFromCart(item.product.id)}
                    >
                      Sil
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="h-fit border border-neutral-200 p-5">
            <p className="text-sm text-neutral-500">Ara Toplam</p>
            <p className="mt-1 text-3xl font-semibold text-[#024e82]">{subtotal} TL</p>
            <Link
              href="/checkout"
              className="mt-5 block bg-[#024e82] px-5 py-3 text-center text-sm font-semibold uppercase text-white"
            >
              Odemeye Gec
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
