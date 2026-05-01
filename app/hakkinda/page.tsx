import Image from "next/image";
import Link from "next/link";

const heroImage =
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1800&q=80";
const storyImage =
  "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=80";
const lifestyleImage =
  "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1800&q=80";
const founderImage =
  "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80";

function AboutHero() {
  return (
    <section className="relative -mx-4 h-[78vh] min-h-[620px] md:-mx-8">
      <Image src={heroImage} alt="Marka Hikayesi Hero" fill priority className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-black/38" />
      <div className="absolute inset-0 mx-auto flex w-full max-w-7xl items-end px-4 pb-14 md:px-8 md:pb-18">
        <div className="max-w-2xl text-white">
          <p className="text-xs tracking-[0.26em] uppercase text-white/85">BK-BOUTIQUE</p>
          <h1 className="mt-4 text-5xl leading-[0.95] tracking-tight md:text-7xl [font-family:var(--font-serif)]">
            Modern feminenligi isliyoruz
          </h1>
          <p className="mt-4 text-sm text-white/90 md:text-base">
            Sade cizgiler, guclu siluetler ve zamansiz premium parcalar.
          </p>
        </div>
      </div>
    </section>
  );
}

function BrandStory() {
  return (
    <section className="py-24">
      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="relative h-[560px] overflow-hidden bg-neutral-100 lg:ml-8">
          <Image src={storyImage} alt="Marka Hikayesi" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
        </div>
        <div className="lg:-ml-10">
          <p className="text-xs tracking-[0.24em] uppercase text-[#8d7e58]">Brand Story</p>
          <h2 className="mt-4 text-4xl tracking-tight text-[#1d1d1d] md:text-5xl [font-family:var(--font-serif)]">
            Sessiz ama guclu bir ifade
          </h2>
          <div className="mt-6 space-y-4 text-[#666]">
            <p>
              BK-Boutique, modern kadinin gunluk ritmine uyumlanan sade ama etkili parcalar yaratma
              vizyonuyla 2022 yilinda dogdu.
            </p>
            <p>
              Her koleksiyonda zamansiz siluet, kaliteli kumas secimi ve rafine detaylari bir araya
              getirerek uzun omurlu bir gardrop deneyimi sunuyoruz.
            </p>
            <p>
              Hizli tuketim yerine secili urun anlayisini benimsiyor; az ama karakterli parcalarla
              stilini netlestirmek isteyen kadinlara hitap ediyoruz.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function AtelierProcess() {
  const steps = [
    { title: "Kumas Secimi", text: "Dokusu guclu, omru uzun ve konforlu kumaslarla baslariz." },
    { title: "Siluet Tasarimi", text: "Kadin bedenine akici oturan modern kaliplari rafine ederiz." },
    { title: "Son Dokunus", text: "Her urun kalite kontrolunden gecerek butik standartina ulasir." },
  ];
  return (
    <section className="py-20">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="text-xs tracking-[0.24em] uppercase text-[#8d7e58]">Atelier</p>
          <h3 className="mt-4 text-4xl tracking-tight text-[#1d1d1d] md:text-5xl [font-family:var(--font-serif)]">
            Uretim yaklasimimiz
          </h3>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <article key={step.title} className="border border-neutral-200 p-5">
              <p className="text-sm font-medium text-[#1d1d1d]">{step.title}</p>
              <p className="mt-3 text-sm text-[#666]">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandValues() {
  const values = [
    {
      title: "QUALITY",
      subtitle: "Premium Materyaller",
      text: "Yuksek kalite kumaslar ve detay odakli iscilik.",
    },
    {
      title: "SUSTAINABILITY",
      subtitle: "Etik Uretim",
      text: "Sorumlu uretim ve dengeli koleksiyon planlamasi.",
    },
    {
      title: "DESIGN",
      subtitle: "Modern Minimal Stil",
      text: "Temiz cizgiler, guclu siluet ve zamansiz estetik.",
    },
  ];

  return (
    <section className="border-y border-neutral-200 py-18">
      <div className="grid gap-8 md:grid-cols-3">
        {values.map((value) => (
          <article key={value.title} className="text-center">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#1d1d1d]">{value.title}</p>
            <p className="mt-3 text-base text-[#8d7e58] [font-family:var(--font-serif)]">{value.subtitle}</p>
            <p className="mx-auto mt-2 max-w-xs text-sm text-[#666]">{value.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section className="py-20 text-center">
      <p className="text-xs tracking-[0.24em] uppercase text-[#8d7e58]">Tasarim Felsefemiz</p>
      <h3 className="mx-auto mt-5 max-w-4xl text-4xl leading-tight tracking-tight text-[#1d1d1d] md:text-6xl [font-family:var(--font-serif)]">
        Gunluk zarafeti guclendiren zamansiz parcalar tasarliyoruz.
      </h3>
    </section>
  );
}

function LifestyleSection() {
  return (
    <section className="relative -mx-4 h-[62vh] min-h-[500px] md:-mx-8">
      <Image src={lifestyleImage} alt="Yasam Tarzi" fill className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-black/15" />
    </section>
  );
}

function Founder() {
  return (
    <section className="py-22">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[300px_1fr] md:items-center">
        <div className="relative mx-auto h-[320px] w-[260px] overflow-hidden bg-neutral-100">
          <Image src={founderImage} alt="Kurucu" fill className="object-cover" sizes="260px" />
        </div>
        <div className="text-center md:text-left">
          <p className="text-xs tracking-[0.24em] uppercase text-[#8d7e58]">Kurucu</p>
          <h4 className="mt-4 text-3xl tracking-tight text-[#1d1d1d] [font-family:var(--font-serif)]">Burcu Kutsal</h4>
          <p className="mt-2 text-sm uppercase tracking-[0.16em] text-[#666]">Kreatif Direktor</p>
          <p className="mt-5 max-w-xl text-[#666]">
            BK-Butik vizyonu; kendine guvenen kadinlar icin sade, guclu ve her sezon degerini
            koruyan koleksiyonlar uretmektir.
          </p>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="border-t border-neutral-200 py-16 text-center">
      <h5 className="text-3xl tracking-tight text-[#1d1d1d] md:text-4xl [font-family:var(--font-serif)]">
        Koleksiyonu Kesfet
      </h5>
      <Link
        href="/products"
        className="mt-7 inline-flex bg-[#024e82] px-10 py-3 text-xs font-medium tracking-[0.18em] uppercase text-white"
      >
        Simdi Alisveris Yap
      </Link>
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className="-my-8 bg-white">
      <AboutHero />
      <BrandStory />
      <AtelierProcess />
      <BrandValues />
      <Philosophy />
      <LifestyleSection />
      <Founder />
      <CTA />
    </div>
  );
}
