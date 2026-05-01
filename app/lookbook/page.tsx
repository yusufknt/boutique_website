import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";

const lookbook = products.slice(0, 6);

export default function LookbookPage() {
  return (
    <div className="space-y-10 py-8">
      <header className="text-center">
        <p className="text-xs tracking-[0.24em] uppercase text-[#8d7e58]">Lookbook</p>
        <h1 className="mt-4 text-5xl tracking-tight text-[#1d1d1d] [font-family:var(--font-serif)]">
          BK Editorial Kareler
        </h1>
      </header>

      <section className="grid gap-6 md:grid-cols-3">
        {lookbook.map((item) => (
          <article key={item.id} className="space-y-3">
            <div className="relative h-96 overflow-hidden bg-neutral-100">
              <Image src={item.image} alt={item.name} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 33vw" />
            </div>
            <p className="text-sm text-[#555]">{item.name}</p>
          </article>
        ))}
      </section>

      <div className="text-center">
        <Link
          href="/products"
          className="inline-flex border border-[#1d1d1d] px-8 py-3 text-xs tracking-[0.2em] uppercase transition hover:bg-[#1d1d1d] hover:text-white"
        >
          Parcalari Incele
        </Link>
      </div>
    </div>
  );
}
