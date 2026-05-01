import { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "1",
    slug: "satin-midi-elbise",
    name: "Satin Midi Elbise",
    category: "Elbise",
    price: 1899,
    image:
      "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=900&q=80",
    description:
      "Akıcı dokusu ve zarif kesimiyle hem gündüz hem gece kombinleri için modern bir parca.",
  },
  {
    id: "2",
    slug: "oversize-keten-gomlek",
    name: "Oversize Keten Gomlek",
    category: "Gomlek",
    price: 1299,
    image:
      "https://images.unsplash.com/photo-1554412933-514a83d2f3c8?auto=format&fit=crop&w=900&q=80",
    description:
      "Yaz aylarina uygun nefes alan kumas, rahat kalip ve minimal bir siluet.",
  },
  {
    id: "3",
    slug: "yuksek-bel-pantolon",
    name: "Yuksek Bel Palazzo Pantolon",
    category: "Pantolon",
    price: 1599,
    image:
      "https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&w=900&q=80",
    description:
      "Vucudu toparlayan formu ve premium durusuyla kapsul gardirobun ana parcasi.",
  },
  {
    id: "4",
    slug: "orgu-triko-kazak",
    name: "Ince Orgu Triko Kazak",
    category: "Triko",
    price: 1499,
    image:
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=80",
    description:
      "Yumusak doku, modern renk tonu ve gunluk kullanima uygun rahat tasarim.",
  },
  {
    id: "5",
    slug: "kemerli-blazer-ceket",
    name: "Kemerli Blazer Ceket",
    category: "Ceket",
    price: 2399,
    image:
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=80",
    description:
      "Sezon gecislerinde guclu bir durus kazandiran zamansiz ve cool bir parca.",
  },
  {
    id: "6",
    slug: "piliseli-etek",
    name: "Piliseli Midi Etek",
    category: "Etek",
    price: 1199,
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    description:
      "Hafif ve hareketli yapisiyla feminen stilin vazgecilmez tamamlayicisi.",
  },
  {
    id: "7",
    slug: "tas-detayli-abiye-elbise",
    name: "Tas Detayli Abiye Elbise",
    category: "Abiye",
    price: 3299,
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    description:
      "Davet geceleri icin tas islemeli, zarif ve dikkat cekici ozel tasarim.",
  },
  {
    id: "8",
    slug: "kisa-trenc-kap",
    name: "Kisa Trenc Kap",
    category: "Dis Giyim",
    price: 2699,
    image:
      "https://images.unsplash.com/photo-1542295669297-4d352b042bca?auto=format&fit=crop&w=900&q=80",
    description:
      "Gecis mevsimlerinde modern durusu destekleyen hafif ve sik dis giyim parcasi.",
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
