"use client";

import { useCart } from "@/context/cart-context";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const shipping = items.length > 0 ? 99 : 0;
  const total = subtotal + shipping;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <section className="space-y-6">
        <div className="bg-[#f5f5f5] p-8">
          <h1 className="text-4xl font-bold text-[#1d1d1d]">Odeme</h1>
          <p className="mt-2 text-[#555]">Teslimat ve odeme bilgilerini girerek siparisini tamamla.</p>
        </div>

        <form className="space-y-4 border border-neutral-200 p-5">
          <div className="grid gap-4 md:grid-cols-2">
            <input className="rounded-lg border p-3" placeholder="Ad" />
            <input className="rounded-lg border p-3" placeholder="Soyad" />
          </div>
          <input className="w-full rounded-lg border p-3" placeholder="Telefon" />
          <input className="w-full rounded-lg border p-3" placeholder="Adres" />
          <div className="grid gap-4 md:grid-cols-3">
            <input className="rounded-lg border p-3" placeholder="Il" />
            <input className="rounded-lg border p-3" placeholder="Ilce" />
            <input className="rounded-lg border p-3" placeholder="Posta Kodu" />
          </div>
          <button
            type="button"
            className="w-full bg-[#024e82] px-5 py-3 text-sm font-semibold uppercase text-white"
            onClick={clearCart}
          >
            Siparisi Tamamla
          </button>
        </form>
      </section>

      <aside className="h-fit border border-neutral-200 p-5">
        <h2 className="text-lg font-semibold">Siparis Ozeti</h2>
        <div className="mt-4 space-y-2 text-sm">
          {items.map((item) => (
            <div key={item.product.id} className="flex justify-between text-neutral-600">
              <span>
                {item.product.name} x {item.quantity}
              </span>
              <span>{item.product.price * item.quantity} TL</span>
            </div>
          ))}
        </div>
        <hr className="my-4 border-neutral-200" />
        <div className="space-y-1 text-sm">
          <div className="flex justify-between">
            <span>Ara Toplam</span>
            <span>{subtotal} TL</span>
          </div>
          <div className="flex justify-between">
            <span>Kargo</span>
            <span>{shipping} TL</span>
          </div>
          <div className="mt-2 flex justify-between text-base font-semibold">
            <span>Genel Toplam</span>
            <span className="text-[#024e82]">{total} TL</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
