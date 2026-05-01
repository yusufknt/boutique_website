import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { products } from "@/lib/products";

type ProductsPageProps = {
  searchParams: Promise<{ category?: string }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const resolvedSearchParams = await searchParams;
  const selectedCategory = resolvedSearchParams.category;
  const categories = Array.from(new Set(products.map((product) => product.category)));
  const filteredProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products;

  return (
    <div className="space-y-10">
      <div className="border-y border-neutral-200 py-16 text-center">
        <p className="text-xs tracking-[0.24em] uppercase text-[#024e82]">Burcu Kutsal Butik</p>
        <h1 className="mt-4 text-4xl tracking-tight text-[#1d1d1d] md:text-5xl [font-family:var(--font-serif)]">
          Secili Parcalar
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-[#555]">
          Zamansiz, sade ve premium bir durus icin ozenle secilen kadin giyim urunleri.
        </p>
      </div>

      <section className="sticky top-[68px] z-20 border-y border-neutral-200 bg-white/95 py-4 backdrop-blur">
        <div className="flex flex-wrap items-center justify-center gap-5 text-xs tracking-[0.16em] uppercase">
          <Link
            href="/products"
            className={!selectedCategory ? "text-[#024e82]" : "text-[#666] transition hover:text-[#024e82]"}
          >
            Tumu
          </Link>
          {categories.map((category) => (
            <Link
              key={category}
              href={`/products?category=${encodeURIComponent(category)}`}
              className={selectedCategory === category ? "text-[#024e82]" : "text-[#666] transition hover:text-[#024e82]"}
            >
              {category}
            </Link>
          ))}
          <span className="text-[#9a9a9a]">Size</span>
          <span className="text-[#9a9a9a]">Color</span>
        </div>
      </section>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {filteredProducts.map((product, index) => {
          const hoverImage = filteredProducts[index + 1]?.image ?? products[(index + 2) % products.length].image;
          return (
            <article key={product.id} className="group">
              <Link href={`/product/${product.slug}`} className="block">
                <div className="relative h-[480px] overflow-hidden bg-neutral-100">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-opacity duration-500 group-hover:opacity-0"
                    sizes="(max-width: 1280px) 50vw, 33vw"
                  />
                  <Image
                    src={hoverImage}
                    alt={`${product.name} ikinci gorunum`}
                    fill
                    className="object-cover opacity-0 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-100"
                    sizes="(max-width: 1280px) 50vw, 33vw"
                  />
                  <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="flex justify-center">
                      <AddToCartButton product={product} />
                    </div>
                  </div>
                </div>
              </Link>
              <div className="pt-4 text-center">
                <p className="text-lg tracking-tight text-[#1d1d1d] [font-family:var(--font-serif)]">{product.name}</p>
                <p className="mt-1 text-xs text-[#666]">{product.price} TL</p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
