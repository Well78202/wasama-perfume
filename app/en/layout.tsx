import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Wasama Perfume | Fragrance Store",
    template: "%s | Wasama Perfume",
  },
  openGraph: {
    type: "website",
    siteName: "Wasama Perfume",
    locale: "en_US",
    title: "Wasama Perfume | Fragrance Store",
    description: "Shop men's, women's and unisex fragrances at Wasama Perfume.",
    images: ["/images/logo.jpeg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wasama Perfume | Fragrance Store",
    description: "Shop men's, women's and unisex fragrances at Wasama Perfume.",
    images: ["/images/logo.jpeg"],
  },
};

export default function EnglishLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      lang="en"
      dir="ltr"
      className="font-[var(--font-inter)]"
    >
      {children}
    </div>
  );
}
