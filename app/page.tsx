"use client";

import { useState } from "react";
import Image from "next/image";

const business = {
  name: "Sapanca Balıkçı Hüseyin Et ve Balık Restorant",
  category: "Balık & Et Restoranı",
  rating: 4.1,
  reviewCount: 276,
  priceRange: "₺600–1.600 kişi başı",
  phoneIntl: "+905304809054",
  phoneDisplay: "0530 480 90 54",
  address:
    "Hasanpaşa Mahallesi, Kırkpınar Tepebaşı, İstasyon 3 Cad. No:54, 54600 Sapanca/Sakarya",
  hours: "Her gün 10:00 – 22:00",
  services: ["Yerinde Servis", "Arabaya Servis", "Adrese Teslimat"],
};

const waLink = `https://wa.me/${business.phoneIntl.replace(
  "+",
  ""
)}?text=${encodeURIComponent("Merhaba, masa ayırtmak istiyorum")}`;

const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  business.address
)}`;

const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
  business.address
)}&output=embed`;

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: business.name,
  image: [
    "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=1200&q=80",
  ],
  telephone: business.phoneIntl,
  priceRange: "₺600–₺1.600",
  servesCuisine: ["Balık", "Et"],
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Hasanpaşa Mahallesi, Kırkpınar Tepebaşı, İstasyon 3 Cad. No:54",
    addressLocality: "Sapanca",
    addressRegion: "Sakarya",
    postalCode: "54600",
    addressCountry: "TR",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: 4.1,
    reviewCount: 276,
  },
  openingHours: "Mo-Su 10:00-22:00",
  hasDriveThroughService: true,
};

const menuItems = [
  {
    category: "Izgara",
    name: "Izgara Levrek",
    desc: "Günlük taze levrek, zeytinyağı ve limonla közde pişirilir",
    price: 550,
  },
  {
    category: "Izgara",
    name: "Çipura",
    desc: "Deniz çipurası, közlenmiş domates ve roka eşliğinde",
    price: 520,
  },
  {
    category: "Izgara",
    name: "Izgara Tekir",
    desc: "Günün taze tekiri, ustamızın köz ateşinden",
    price: 480,
  },
  {
    category: "Kızartma",
    name: "Kalamar Tava",
    desc: "Çıtır çıtır kalamar, sarımsaklı tarator sos ile",
    price: 380,
  },
  {
    category: "Kızartma",
    name: "Hamsi Tava",
    desc: "Karadeniz'in taze hamsisi, mısır unuyla çıtır çıtır",
    price: 320,
  },
  {
    category: "Sıcaklar",
    name: "Karides Güveç",
    desc: "Tereyağı, sarımsak ve kaşarla güveçte fırınlanır",
    price: 450,
  },
  {
    category: "Et",
    name: "Izgara Köfte",
    desc: "Günlük çekilmiş dana kıyması, köz biber ve domatesle",
    price: 280,
  },
  {
    category: "Et",
    name: "Antrikot",
    desc: "250 gr dana antrikot, tereyağı ve baharat karışımıyla",
    price: 750,
  },
  {
    category: "Tatlı",
    name: "Kabak Tatlısı",
    desc: "Ceviz ve tahinle servis edilen geleneksel lezzet",
    price: 150,
  },
];

const reviews = [
  {
    author: "Aya Awaad",
    stars: 5,
    when: "10 ay önce",
    text: "Love their food, their service and everyone working there are so nice! Food was so good, ordered fish, kabab, steak, and everything was delicious!",
  },
  {
    author: "Ragad Alaslani",
    stars: 5,
    when: "3 yıl önce",
    text: "The food is 10/10 and the service is perfect. Highly recommended.",
  },
  {
    author: "Cansu Yener",
    stars: 5,
    when: "9 ay önce",
    text: "Me and my husband loved the food! The prices were exactly the same as on the menu.",
  },
  {
    author: "Anastasiya Kastsiushkina",
    stars: 5,
    when: "3 ay önce",
    text: "Very tasty and fresh fish.",
  },
  {
    author: "Mohamed Hassan",
    stars: 5,
    when: "3 yıl önce",
    text: "Amazing food, amazing service.",
  },
  {
    author: "Wael Al Gohari",
    stars: 5,
    when: "3 yıl önce",
    text: "Nice place.",
  },
];

const topics = [
  "Balık",
  "Kalamar",
  "Levrek",
  "Hamsi Tava",
  "Taze Balık",
  "Tekir",
  "Kabak Tatlısı",
  "Temiz Mekân",
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />
      <Nav />
      <main>
        <Hero />
        <FreshStrip />
        <MenuSection />
        <Story />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function FishIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M5.5 12 2.5 9.5v5L5.5 12z" fill="currentColor" stroke="none" />
      <path d="M5 12c2.7-4.6 6.8-6.6 11.1-6.6 2.6 0 4.8.9 6.4 2.2-.9.5-1.7 1-2.2 1.5-.5.6-.8 1.2-.8 1.9s.3 1.3.8 1.9c.5.6 1.3 1.1 2.2 1.6-1.6 1.3-3.8 2.2-6.4 2.2C11.8 18.7 7.7 16.7 5 12z" />
      <circle cx="16.6" cy="10.6" r="0.6" fill="currentColor" />
    </svg>
  );
}

function StarIcon({
  className = "h-4 w-4",
  filled = true,
}: {
  className?: string;
  filled?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={filled ? 0 : 1.5}
      className={className}
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function Stars({
  count,
  className = "h-4 w-4",
}: {
  count: number;
  className?: string;
}) {
  return (
    <div className="flex gap-0.5 text-coral-500">
      {[1, 2, 3, 4, 5].map((s) => (
        <StarIcon key={s} className={className} filled={s <= Math.round(count)} />
      ))}
    </div>
  );
}

function HamburgerIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "#menu", label: "Menü" },
    { href: "#hikayemiz", label: "Hikayemiz" },
    { href: "#yorumlar", label: "Yorumlar" },
    { href: "#iletisim", label: "İletişim" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-coral-500/25 bg-sea-900/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <FishIcon className="h-7 w-7 text-coral-400" />
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg font-semibold text-sand-50">
              Balıkçı Hüseyin
            </span>
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.28em] text-coral-300">
              Sapanca
            </span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-semibold text-sea-100/85 transition-colors hover:text-coral-300"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[#25D366]/20 transition-all duration-300 hover:scale-[1.02] hover:bg-[#1fb958]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Masa Ayırt</span>
            <span className="sm:hidden">Ayırt</span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-sand-50 transition-colors hover:text-coral-300 md:hidden"
          >
            {menuOpen ? <CloseIcon /> : <HamburgerIcon />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="border-t border-coral-500/25 bg-sea-900/95 px-6 pb-6 pt-4 backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-semibold text-sea-100/85 transition-colors hover:bg-coral-500/10 hover:text-coral-300"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#25D366]/20 transition-all duration-300 hover:bg-[#1fb958]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp&apos;tan Masa Ayırt
          </a>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const ratingDisplay = business.rating.toFixed(1).replace(".", ",");

  return (
    <section
      id="top"
      className="wood-texture relative overflow-hidden bg-sea-900"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 80% 10%, rgba(224,122,95,0.14), transparent 55%)",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 pb-24 pt-32 lg:grid-cols-2 lg:pb-32 lg:pt-40">
        <div className="animate-fade-up">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.32em] text-coral-300">
            Kırkpınar Tepebaşı &bull; Sapanca
          </p>
          <h1 className="font-serif text-5xl font-bold leading-[1.08] text-sand-50 sm:text-6xl xl:text-7xl">
            Balıkçı
            <br />
            <span className="text-coral-400">Hüseyin</span>
          </h1>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.22em] text-sea-200">
            {business.category}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-2 rounded-full border border-coral-400/40 bg-sea-800/80 px-4 py-1.5">
              <Stars count={business.rating} className="h-3.5 w-3.5" />
              <span className="text-sm font-bold text-sand-50">
                {ratingDisplay}
              </span>
              <span className="text-xs text-sea-200/80">
                {business.reviewCount} Google değerlendirmesi
              </span>
            </span>
          </div>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-sea-100/85">
            Günlük taze balık, usta ızgara ve samimi bir sofra. Sapanca&apos;da
            balık denince ilk akla gelen adres — aynı zamanda et severler için
            de.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 rounded-full bg-[#25D366] px-8 py-3.5 text-sm font-bold text-white shadow-xl shadow-[#25D366]/25 transition-all duration-300 hover:scale-[1.02] hover:bg-[#1fb958]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp&apos;tan Masa Ayırt
            </a>
            <a
              href="#menu"
              className="rounded-full border border-coral-400/60 px-8 py-3.5 text-sm font-bold text-coral-300 transition-all duration-300 hover:scale-[1.02] hover:bg-coral-500/10 hover:border-coral-300"
            >
              Menüyü Gör
            </a>
          </div>
        </div>

        <div className="animate-fade-up relative [animation-delay:0.2s]">
          <div className="absolute -inset-3 -rotate-2 rounded-3xl border-2 border-coral-500/50" />
          <div className="relative rotate-1 overflow-hidden rounded-3xl shadow-2xl shadow-sea-950/60">
            <Image
              src="https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=1200&q=80"
              alt="Közde pişirilmiş taze levrek"
              width={1200}
              height={900}
              priority
              className="hero-zoom h-full w-full object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-sea-950/70 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between">
              <p className="font-serif text-xl font-semibold text-sand-50">
                Günlük Taze Balık
              </p>
              <span className="rounded-full bg-coral-500 px-4 py-1.5 text-xs font-bold text-white">
                {business.hours}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FreshStrip() {
  const items = [
    { icon: "fish", label: "Her sabah taze balık" },
    { icon: "fire", label: "Usta közde pişirim" },
    { icon: "meat", label: "Et ve balık bir arada" },
  ];

  return (
    <div className="bg-coral-500">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-4 px-6 py-5 sm:flex-row sm:gap-12">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-2.5">
            {item.icon === "fish" && <FishIcon className="h-5 w-5 text-white" />}
            {item.icon === "fire" && (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="text-white"
              >
                <path d="M12 22c4.4 0 7-2.8 7-6.5 0-3-2-5.2-3.5-7C14.7 7.2 14 5.5 14 3c-3 1.5-5 4-5 7.5 0 1 .2 1.8.5 2.5-.6-.4-1.5-1-1.5-2C5.5 9 4 8.5 4 8.5s-.5 3 .5 6c.6 1.8 2.2 7.5 7.5 7.5z" />
              </svg>
            )}
            {item.icon === "meat" && (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="text-white"
              >
                <path d="M12 3c4 0 7 2.5 7 6 0 2-.8 3.8-1.6 5.6-.6 1.3-.4 2.6.4 3.4H7.2c.8-.8 1-2.1.4-3.4C6.8 12.8 6 11 6 9c0-3.5 2-6 6-6z" />
                <path d="M3 21h18" />
              </svg>
            )}
            <span className="text-sm font-bold text-white">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MenuSection() {
  const categories = Array.from(new Set(menuItems.map((i) => i.category)));

  return (
    <section id="menu" className="scroll-mt-20 bg-sand-100 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="fade-in mb-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-coral-600">
            Menü
          </p>
          <h2 className="font-serif text-4xl font-bold text-sea-900 sm:text-5xl">
            Denizden Sofranıza
          </h2>
          <p className="mx-auto mt-4 max-w-md leading-relaxed text-sea-800/70">
            Bugün hangi balık taze, o sofranızda. Ortalama kişi başı{" "}
            {business.priceRange}.
          </p>
        </div>

        <div className="mb-12 flex flex-wrap items-center justify-center gap-3">
          {business.services.map((s) => (
            <span
              key={s}
              className="rounded-full border border-sea-500/40 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-sea-700"
            >
              {s}
            </span>
          ))}
          <span className="flex items-center gap-2 rounded-full bg-sea-800 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-sand-50">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            {business.hours}
          </span>
        </div>

        {categories.map((cat, catIndex) => (
          <div
            key={cat}
            className="fade-in mb-12 last:mb-0"
            style={{ animationDelay: `${0.1 + catIndex * 0.1}s` }}
          >
            <div className="mb-6 flex items-center gap-4">
              <FishIcon className="h-5 w-5 text-coral-500" />
              <h3 className="font-serif text-2xl font-semibold text-sea-800">
                {cat}
              </h3>
              <div className="h-px flex-1 bg-sea-300/60" />
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {menuItems
                .filter((i) => i.category === cat)
                .map((item, i) => (
                  <div
                    key={item.name}
                    className="fade-in h-full"
                    style={{ animationDelay: `${(i % 3) * 0.1}s` }}
                  >
                    <div className="relative h-full rounded-2xl border border-sand-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                      <span className="absolute -top-3 right-5 rounded-full bg-coral-500 px-4 py-1.5 text-sm font-bold text-white shadow-md shadow-coral-500/30">
                        ₺{item.price}
                      </span>
                      <h4 className="font-serif text-xl font-semibold text-sea-900">
                        {item.name}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-sea-800/70">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}

        <p className="mt-12 text-center text-sm italic text-sea-800/60">
          Balık fiyatları günlük ava göre değişebilir. Güncel fiyatlar için
          tezgâhımıza bekleriz.
        </p>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section id="hikayemiz" className="scroll-mt-20 bg-white py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-2">
        <div className="fade-in">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-coral-600">
            Hikayemiz
          </p>
          <h2 className="font-serif text-4xl font-bold text-sea-900 sm:text-5xl">
            Ustalığın Adı:
            <br />
            Balıkçı Hüseyin
          </h2>
          <div className="mt-7 space-y-5 leading-relaxed text-sea-800/80">
            <p>
              Sapanca&apos;nın Kırkpınar Tepebaşı semtinde, İstasyon 3. Cadde
              üzerinde hizmet veren Balıkçı Hüseyin; adını, balık seçimindeki
              ustalığı dillere destan olan ustamız Hüseyin&apos;den alıyor.
              Her sabah günün ilk ışıklarıyla birlikte en taze balıklar
              tezgâhımıza gelir.
            </p>
            <p>
              Levreğinden çipurasına, tekirinden kalamarına… Köz ateşinde
              pişen her balık; zeytinyağı, limon ve usta dokunuşuyla sofranıza
              taşınır. Balığın yanına en yakışan mezeler, çıtır hamsi tava ve
              cevizli kabak tatlısı da mutfağımızın imzasıdır.
            </p>
            <p>
              Et severleri de unutmadık: günlük çekilen köftemiz ve özenle
              dinlendirilen antrikotlarımızla aynı sofrada hem denizin hem
              karadan gelen lezzetleri buluşturuyoruz. Temizliğe verdiğimiz
              önem ve samimi hizmetimizle misafirlerimizi ağırlamaktan gurur
              duyuyoruz.
            </p>
          </div>
          <p className="mt-8 font-serif text-xl font-semibold italic text-coral-600">
            &ldquo;Denizden sofraya, tazeliğin ustasından.&rdquo;
          </p>
        </div>

        <div
          className="fade-in relative"
          style={{ animationDelay: "0.15s" }}
        >
          <div className="absolute -inset-3 rotate-2 rounded-3xl border-2 border-sea-200" />
          <div className="relative overflow-hidden rounded-3xl shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=1200&q=80"
              alt="Balıkçı Hüseyin meze sofrası"
              width={720}
              height={880}
              className="h-full w-full object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="absolute -bottom-5 left-8 rounded-xl bg-sea-900 px-6 py-3 shadow-lg">
            <p className="font-serif text-sm tracking-wide text-sand-100">
              276 Google değerlendirmesi &bull; 4,1 puan
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const ratingDisplay = business.rating.toFixed(1).replace(".", ",");

  return (
    <section id="yorumlar" className="scroll-mt-20 bg-sand-100 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="fade-in mb-14 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-coral-600">
            Yorumlar
          </p>
          <h2 className="font-serif text-4xl font-bold text-sea-900 sm:text-5xl">
            Misafirlerimiz Ne Diyor?
          </h2>
        </div>

        <div
          className="fade-in mx-auto mb-12 flex max-w-xl flex-col items-center gap-4 rounded-2xl border border-sand-200 bg-white px-8 py-7 text-center shadow-sm"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="flex items-center gap-3">
            <span className="font-serif text-5xl font-bold text-sea-900">
              {ratingDisplay}
            </span>
            <div className="text-left">
              <Stars count={business.rating} className="h-5 w-5" />
              <p className="mt-1 text-sm text-sea-800/70">
                {business.reviewCount} Google değerlendirmesi
              </p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {topics.map((t) => (
              <span
                key={t}
                className="rounded-full bg-sea-100 px-3.5 py-1.5 text-xs font-semibold text-sea-700"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <div
              key={r.author}
              className="fade-in flex h-full flex-col rounded-2xl border border-sand-200 bg-white p-7 shadow-sm transition-all duration-300 hover:shadow-lg"
              style={{ animationDelay: `${(i % 3) * 0.1}s` }}
            >
              <div className="flex items-center justify-between">
                <Stars count={r.stars} />
                <FishIcon className="h-5 w-5 text-sea-200" />
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-sea-800/80">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="mt-5 border-t border-sand-100 pt-4">
                <p className="font-serif text-base font-semibold text-sea-900">
                  {r.author}
                </p>
                <p className="mt-0.5 text-xs text-sea-800/60">{r.when}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="iletisim" className="scroll-mt-20 bg-sea-900 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="fade-in mb-14 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-coral-300">
            İletişim
          </p>
          <h2 className="font-serif text-4xl font-bold text-sand-50 sm:text-5xl">
            Bize Ulaşın
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          <div
            className="fade-in flex flex-col justify-center gap-8"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="flex items-start gap-5">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-coral-500/15 text-coral-300">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-sand-50">
                  Adres
                </h3>
                <p className="mt-1.5 leading-relaxed text-sea-100/75">
                  {business.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-coral-500/15 text-coral-300">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-sand-50">
                  Telefon
                </h3>
                <a
                  href={`tel:${business.phoneIntl}`}
                  className="mt-1.5 block text-sea-100/75 transition-colors hover:text-coral-300"
                >
                  {business.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-coral-500/15 text-coral-300">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-sand-50">
                  Çalışma Saatleri
                </h3>
                <p className="mt-1.5 text-sea-100/75">{business.hours}</p>
                <p className="mt-1 text-xs text-coral-300/90">
                  Ortalama kişi başı {business.priceRange}
                </p>
              </div>
            </div>

            <div className="mt-2 flex flex-col gap-4 sm:flex-row">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-8 py-4 text-sm font-bold text-white shadow-xl shadow-[#25D366]/20 transition-all duration-300 hover:scale-[1.02] hover:bg-[#1fb958]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp&apos;tan Yazın
              </a>
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2.5 rounded-full border border-coral-400/60 px-8 py-4 text-sm font-bold text-coral-300 transition-all duration-300 hover:scale-[1.02] hover:bg-coral-500/10"
              >
                Yol Tarifi Al
              </a>
            </div>
          </div>

          <div
            className="fade-in overflow-hidden rounded-2xl border border-sea-600/60 shadow-2xl"
            style={{ animationDelay: "0.2s" }}
          >
            <iframe
              title="Sapanca Balıkçı Hüseyin Konum"
              src={mapsEmbed}
              width="100%"
              height="420"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-sea-600/40 bg-sea-950 px-6 py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center">
        <a href="#top" className="flex items-center gap-2.5">
          <FishIcon className="h-7 w-7 text-coral-400" />
          <span className="flex flex-col leading-none text-left">
            <span className="font-serif text-xl font-semibold text-sand-50">
              Balıkçı Hüseyin
            </span>
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.28em] text-coral-300">
              Sapanca
            </span>
          </span>
        </a>
        <p className="mt-1 text-xs font-bold uppercase tracking-[0.24em] text-coral-300/80">
          Et & Balık &bull; Günlük Taze
        </p>
        <p className="mt-2 max-w-lg text-sm text-sea-100/50">
          {business.address}
        </p>
        <a
          href={`tel:${business.phoneIntl}`}
          className="text-sm text-sea-100/70 transition-colors hover:text-coral-300"
        >
          {business.phoneDisplay}
        </a>
        <div className="mt-3 flex items-center gap-4">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="text-sea-100/40 transition-colors hover:text-[#25D366]"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <a
            href={mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Google Haritalar"
            className="text-sea-100/40 transition-colors hover:text-coral-300"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </a>
        </div>
        <p className="mt-2 text-xs text-sea-100/40">
          &copy; {new Date().getFullYear()} {business.name}. Tüm hakları
          saklıdır.
        </p>
      </div>
    </footer>
  );
}

function WhatsAppFloat() {
  return (
    <a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile yazın"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-[#25D366]/40 transition-transform hover:scale-110"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-30" />
      <WhatsAppIcon className="relative h-7 w-7" />
    </a>
  );
}
