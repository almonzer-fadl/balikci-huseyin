import type { Metadata } from "next";
import { Lora, Open_Sans } from "next/font/google";
import "./globals.css";

const lora = Lora({
  subsets: ["latin", "latin-ext"],
  variable: "--font-lora",
});

const openSans = Open_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-open-sans",
});

export const metadata: Metadata = {
  title: "Sapanca Balıkçı Hüseyin | Et & Balık Restoranı",
  description:
    "Sapanca Kırkpınar'da günlük taze balık ve et restoranı. Izgara levrek, çipura, kalamar, hamsi tava ve kabak tatlısı. Masa ayırtmak için hemen WhatsApp'tan yazın.",
  keywords: [
    "Sapanca balık restoranı",
    "Balıkçı Hüseyin",
    "Sapanca levrek",
    "Sapanca çipura",
    "Sapanca et restoranı",
    "Kırkpınar balıkçı",
  ],
  openGraph: {
    title: "Sapanca Balıkçı Hüseyin | Et & Balık Restoranı",
    description:
      "Günlük taze balık, usta ızgara ve samimi bir sahil sofrası. Sapanca'da balık denince ilk akla gelen adres.",
    type: "website",
    locale: "tr_TR",
    images: [
      {
        url: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=1200&h=630&fit=crop&q=80",
        width: 1200,
        height: 630,
        alt: "Sapanca Balıkçı Hüseyin",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`${lora.variable} ${openSans.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col bg-sand-50 font-sans text-sea-900">
        {children}
      </body>
    </html>
  );
}
