import type { Metadata } from "next";
import SiteLayout from "./components/layout/SiteLayout";

import Hero from "./components/home/Hero";
import Categories from "./components/home/Categories";
import BestSellers from "./components/home/BestSellers";
import NewArrivals from "./components/home/NewArrivals";
import Features from "./components/home/Features";
import Contact from "./components/home/Contact";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: {
      "ar-EG": "/",
      en: "/en",
      "x-default": "/",
    },
  },
};

export default function HomePage() {
  return (
    <SiteLayout locale="ar">
      <main>
        <Hero locale="ar" />
        <BestSellers locale="ar" />
        <Categories locale="ar" />
        <NewArrivals locale="ar" />
        <Features locale="ar" />
        <Contact locale="ar" />
      </main>
    </SiteLayout>
  );
}
