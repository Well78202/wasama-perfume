import type { Metadata } from "next";
import { Cairo, Inter } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/app/components/layout/WhatsAppButton";
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://wasamaperfume-eg.store").replace(/\/+$/, "");
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-cairo",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "وسامة برفيوم | متجر العطور",
    template: "%s | وسامة برفيوم",
  },

  description:
    "وسامة برفيوم متجر متخصص في بيع العطور الرجالي والحريمي بالجملة والقطاعي.",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    type: "website",
    siteName: "Wasama Perfume",
    locale: "ar_EG",
    alternateLocale: ["en_US"],
    url: siteUrl,
    title: "Wasama Perfume | Perfume Store",
    description: "Wasama Perfume: men's, women's and oriental fragrances in Egypt.",
    images: ["/images/logo.jpeg"],
  },

  twitter: {
    card: "summary_large_image",
    images: ["/images/logo.jpeg"],
  },

  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }
      : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${inter.variable}`}
    >
      <body>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
