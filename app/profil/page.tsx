import Image from "next/image";
import Link from "next/link";

export default function ProfilePage() {
  const recentOrders = [
    { id: "BK-2401", date: "12 Nisan 2026", status: "Teslim Edildi", product: "Satin Midi Elbise" },
    { id: "BK-2377", date: "03 Nisan 2026", status: "Kargoda", product: "Kemerli Blazer Ceket" },
    { id: "BK-2331", date: "25 Mart 2026", status: "Hazirlaniyor", product: "Piliseli Midi Etek" },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-12 py-8">
      <header className="flex items-center justify-between border-b border-neutral-200 pb-8">
        <div className="space-y-3">
          <p className="text-xs tracking-[0.24em] uppercase text-[#8d7e58]">Private Space</p>
          <h1 className="text-4xl tracking-tight text-[#1d1d1d] [font-family:var(--font-serif)]">Profilim</h1>
          <p className="text-sm text-[#666]">Tekrar hos geldin, Burcu. Secimlerin burada seni bekliyor.</p>
        </div>
        <div className="relative h-16 w-16 overflow-hidden rounded-full bg-neutral-100">
          <Image
            src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=300&q=80"
            alt="Profil"
            fill
            className="object-cover"
            sizes="64px"
          />
        </div>
      </header>

      <section className="grid gap-5 md:grid-cols-3">
        <Link
          href="/cart"
          className="group border border-neutral-200 p-6 transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)]"
        >
          <p className="text-xs tracking-[0.18em] uppercase text-[#8d7e58]">Orders</p>
          <p className="mt-3 text-xl [font-family:var(--font-serif)]">Siparislerim</p>
          <p className="mt-2 text-sm text-[#666]">Gecmis ve aktif siparislerini takip et.</p>
        </Link>
        <Link
          href="/products"
          className="group border border-neutral-200 p-6 transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)]"
        >
          <p className="text-xs tracking-[0.18em] uppercase text-[#8d7e58]">Wishlist</p>
          <p className="mt-3 text-xl [font-family:var(--font-serif)]">Favorilerim</p>
          <p className="mt-2 text-sm text-[#666]">Daha sonra bakmak icin secimlerini sakla.</p>
        </Link>
        <Link
          href="/iletisime-gec"
          className="group border border-neutral-200 p-6 transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)]"
        >
          <p className="text-xs tracking-[0.18em] uppercase text-[#8d7e58]">Account</p>
          <p className="mt-3 text-xl [font-family:var(--font-serif)]">Hesap Ayarlari</p>
          <p className="mt-2 text-sm text-[#666]">Iletisim ve profil tercihlerini guncelle.</p>
        </Link>
      </section>

      <section className="space-y-6 border border-neutral-200 p-7">
        <h2 className="text-2xl [font-family:var(--font-serif)] text-[#1d1d1d]">Son Siparisler</h2>
        <div className="space-y-5">
          {recentOrders.map((order) => (
            <article key={order.id} className="grid gap-3 border-l border-neutral-300 pl-4 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <p className="text-sm text-[#1d1d1d]">{order.product}</p>
                <p className="mt-1 text-xs text-[#666]">
                  {order.id} · {order.date}
                </p>
              </div>
              <span className="inline-flex w-fit border border-neutral-300 px-3 py-1 text-[11px] tracking-[0.12em] uppercase text-[#666]">
                {order.status}
              </span>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
