import Image from "next/image";

const contactImage =
  "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1400&q=80";

export default function ContactPage() {
  return (
    <div className="-my-8 bg-white">
      <section className="grid min-h-[78vh] gap-0 md:grid-cols-2">
        <div className="order-2 flex flex-col justify-center px-6 py-16 md:order-1 md:px-12 lg:px-16">
          <p className="text-xs tracking-[0.24em] uppercase text-[#8d7e58]">Contact</p>
          <h1 className="mt-4 text-5xl tracking-tight text-[#1d1d1d] [font-family:var(--font-serif)]">
            Iletisime Gec
          </h1>
          <p className="mt-4 max-w-md text-sm text-[#666]">
            Marka, siparis veya stil destegi icin bize yaz. Ekibimiz en gec 24 saat icinde geri
            doner.
          </p>
          <form className="mt-10 space-y-5">
            <input
              className="w-full border-0 border-b border-neutral-300 bg-transparent py-3 text-sm outline-none transition focus:border-[#1d1d1d]"
              placeholder="Ad Soyad"
            />
            <input
              className="w-full border-0 border-b border-neutral-300 bg-transparent py-3 text-sm outline-none transition focus:border-[#1d1d1d]"
              placeholder="E-posta"
            />
            <textarea
              className="min-h-28 w-full border-0 border-b border-neutral-300 bg-transparent py-3 text-sm outline-none transition focus:border-[#1d1d1d]"
              placeholder="Mesajin"
            />
            <button
              type="button"
              className="inline-flex border border-[#1d1d1d] px-7 py-3 text-xs tracking-[0.18em] uppercase transition hover:bg-[#1d1d1d] hover:text-white"
            >
              Connect
            </button>
          </form>
        </div>

        <div className="order-1 relative min-h-[420px] md:order-2 md:min-h-full">
          <Image src={contactImage} alt="BK Boutique studio" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          <div className="absolute inset-0 bg-black/15" />
        </div>
      </section>

      <section className="border-t border-neutral-200 px-6 py-10 md:px-12 lg:px-16">
        <div className="grid gap-6 text-sm text-[#666] md:grid-cols-4">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#1d1d1d]">Email</p>
            <p className="mt-2">destek@bkbutik.com</p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#1d1d1d]">Instagram</p>
            <p className="mt-2">@burcukutsalbutik</p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#1d1d1d]">Studio</p>
            <p className="mt-2">Nisantasi, Istanbul</p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#1d1d1d]">Yanıt Suresi</p>
            <p className="mt-2">24 saat icinde donus</p>
          </div>
        </div>
      </section>
    </div>
  );
}
