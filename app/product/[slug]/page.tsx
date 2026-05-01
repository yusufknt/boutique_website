import Image from "next/image";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { getProductBySlug } from "@/lib/products";

type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="relative h-[560px] overflow-hidden bg-neutral-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>

      <div className="space-y-7">
        <p className="text-xs uppercase tracking-[0.6px] text-[#024e82]">Burcu Kutsal Butik</p>
        <h1 className="text-4xl font-bold text-[#1d1d1d]">{product.name}</h1>
        <p className="text-base text-[#555]">{product.description}</p>
        <div className="border border-neutral-200 bg-[#fafafa] p-4">
          <p className="text-xs uppercase tracking-[0.6px] text-[#555]">Kategori</p>
          <p className="mt-1 text-base font-semibold text-[#1d1d1d]">{product.category}</p>
        </div>
        <p className="text-3xl font-semibold text-[#024e82]">{product.price} TL</p>
        <AddToCartButton product={product} />
      </div>
    </div>
  );
}
