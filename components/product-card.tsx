import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";
import { AddToCartButton } from "@/components/add-to-cart-button";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="overflow-hidden border border-neutral-200 bg-white">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative h-80 w-full bg-neutral-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition duration-300 hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      </Link>
      <div className="space-y-2 p-4 text-center">
        <Link href={`/product/${product.slug}`} className="block text-base font-semibold text-[#1d1d1d]">
          {product.name}
        </Link>
        <p className="text-xs uppercase tracking-[0.6px] text-[#555]">{product.category}</p>
        <div className="flex items-center justify-center gap-4 pt-2">
          <p className="text-sm font-semibold text-[#024e82]">{product.price} TL</p>
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
}
