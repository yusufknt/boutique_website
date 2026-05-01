"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { products } from "@/lib/products";

const heroImage =
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=2000&q=80";
const newProducts = products.slice(0, 4);
const collections = [
  {
    title: "Yaz Koleksiyonu",
    subtitle: "Sicak gunler icin hafif kumaslar",
    image: products[5]?.image ?? products[0].image,
  },
  {
    title: "Minimal Essentials",
    subtitle: "Zamansiz gardiroplar icin temiz kesimler",
    image: products[1]?.image ?? products[0].image,
  },
  {
    title: "Gece Seckisi",
    subtitle: "Geceye uygun guclu siluetler",
    image: products[6]?.image ?? products[0].image,
  },
];
const lookbookFrames = products.slice(2, 5);

const fadeUp = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" as const },
  viewport: { once: true, amount: 0.2 },
};

export default function Home() {
  return (
    <div className="-my-8 bg-white text-[#1d1d1d]">
      <section className="relative -mx-4 h-[85vh] min-h-[760px] md:-mx-8">
        <Image src={heroImage} alt="BK Boutique editorial hero" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 mx-auto flex w-full max-w-7xl items-end px-4 pb-18 md:px-8 md:pb-22">
          <motion.div {...fadeUp} className="max-w-2xl text-white">
            <p className="text-xs font-medium tracking-[0.3em] uppercase">YENI SEZON 2026</p>
            <h1 className="mt-4 text-5xl leading-[0.95] font-semibold tracking-tight md:text-7xl [font-family:var(--font-serif)]">
              Modern kadinlar icin rafine zarafet
            </h1>
            <Link
              href="/products"
              className="mt-8 inline-flex border border-white px-8 py-3 text-xs font-medium tracking-[0.24em] uppercase transition hover:bg-white hover:text-black"
            >
              Simdi Kesfet
            </Link>
          </motion.div>
        </div>
      </section>

      <motion.section id="new" {...fadeUp} className="py-18">
        <div className="text-center">
          <h2 className="text-4xl tracking-tight md:text-5xl [font-family:var(--font-serif)]">Yeni Gelenler</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#666] md:text-base">
            Yeni koleksiyonumuzdaki en taze parcalari kesfet.
          </p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {newProducts.map((product, index) => {
            const hoverImage = products[index + 1]?.image ?? product.image;
            return (
              <article key={product.id} className="group">
                <Link href={`/product/${product.slug}`} className="block">
                  <div className="relative h-80 overflow-hidden bg-neutral-100">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-opacity duration-400 group-hover:opacity-0"
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                    <Image
                      src={hoverImage}
                      alt={`${product.name} detail`}
                      fill
                      className="object-cover opacity-0 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <div className="flex justify-center">
                        <AddToCartButton product={product} />
                      </div>
                    </div>
                  </div>
                </Link>
                <div className="pt-4 text-center">
                  <p className="text-sm font-medium">{product.name}</p>
                  <p className="mt-1 text-sm text-[#6f6f6f]">{product.price} TL</p>
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/products"
            className="inline-flex border border-[#1d1d1d] px-8 py-3 text-xs tracking-[0.2em] uppercase transition hover:bg-[#1d1d1d] hover:text-white"
          >
            Tum Yeni Urunleri Gor
          </Link>
        </div>
      </motion.section>

      <motion.section id="collection" {...fadeUp} className="py-16">
        <div className="text-center">
          <h3 className="text-4xl tracking-tight md:text-5xl [font-family:var(--font-serif)]">Koleksiyonlar</h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#666] md:text-base">
            Sezonluk moda seckileri olarak hazirlanan ozel hikayeler.
          </p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {collections.map((collection) => (
            <article key={collection.title} className="group relative h-[460px] overflow-hidden">
              <Image
                src={collection.image}
                alt={collection.title}
                fill
                className="object-cover transition duration-700 group-hover:scale-110"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/25 transition duration-500 group-hover:bg-black/45" />
              <div className="absolute inset-x-8 bottom-8 text-white">
                <h4 className="text-3xl [font-family:var(--font-serif)]">{collection.title}</h4>
                <p className="mt-2 text-sm text-white/85">{collection.subtitle}</p>
                <Link
                  href="/products"
                  className="mt-5 inline-flex border border-white px-4 py-2 text-[10px] tracking-[0.18em] uppercase"
                >
                  Koleksiyonu Incele
                </Link>
              </div>
            </article>
          ))}
        </div>
      </motion.section>

      <motion.section {...fadeUp} className="grid gap-8 py-18 md:grid-cols-[1fr_1fr] md:items-center">
        <div>
          <p className="text-xs tracking-[0.24em] uppercase text-[#8d7e58]">Marka Hikayesi</p>
          <h3 className="mt-4 text-4xl leading-tight tracking-tight md:text-5xl [font-family:var(--font-serif)]">
            Gunluk stile editorial bir bakis
          </h3>
          <p className="mt-5 max-w-md text-[#666]">
            BK-Boutique, rafine siluetleri ve yalin guveni birlestirerek gunluk giyimi premium bir
            rituele donusturur.
          </p>
          <Link
            href="/hakkinda"
            className="mt-7 inline-flex border border-[#1d1d1d] px-7 py-3 text-xs tracking-[0.2em] uppercase transition hover:bg-[#1d1d1d] hover:text-white"
          >
            Markayi Kesfet
          </Link>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {lookbookFrames.map((item) => (
            <div key={item.id} className="relative h-64 overflow-hidden bg-neutral-100">
              <Image src={item.image} alt={item.name} fill className="object-cover" sizes="(max-width: 1024px) 33vw, 20vw" />
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section {...fadeUp} className="border-y border-neutral-200 py-16 text-center">
        <h4 className="text-3xl tracking-tight [font-family:var(--font-serif)]">Toplulugumuza Katil</h4>
        <form className="mx-auto mt-6 flex w-full max-w-xl items-center gap-3">
          <input
            type="email"
            placeholder="E-posta adresin"
            className="h-12 flex-1 border border-neutral-300 px-4 text-sm outline-none transition focus:border-[#024e82]"
          />
          <button type="button" className="h-12 bg-[#024e82] px-6 text-xs font-medium tracking-[0.15em] uppercase text-white">
            Abone Ol
          </button>
        </form>
      </motion.section>
    </div>
  );
}
