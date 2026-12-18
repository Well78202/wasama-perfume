import Link from "next/link";
import {
  ScrollText,
  ShoppingBag,
  CreditCard,
  BadgeCheck,
  Truck,
  ArrowLeftRight,
  UserRound,
  MessageCircle,
  ArrowUpLeft,
  ArrowUpRight,
} from "lucide-react";

import type { Locale } from "@/lib/translations";

type Props = {
  locale: Locale;
};

const icons = [ShoppingBag, CreditCard, BadgeCheck, Truck, ArrowLeftRight, UserRound, ScrollText, BadgeCheck];

export default function TermsPage({ locale }: Props) {
  const ar = locale === "ar";
  const Arrow = ar ? ArrowUpLeft : ArrowUpRight;
  const prefix = ar ? "" : "/en";

  const whatsappUrl =
    "https://wa.me/201204791050?text=" +
    encodeURIComponent(
      ar
        ? "أهلاً وسامة برفيوم، عندي استفسار بخصوص الشروط والأحكام."
        : "Hello Wasama Perfume, I have a question about your terms and conditions.",
    );

  const content = ar
    ? {
        eyebrow: "TERMS & CONDITIONS",
        title: "الشروط",
        accent: "والأحكام.",
        description:
          "تعرف على المعلومات الأساسية المتعلقة باستخدام متجر وسامة برفيوم، وإتمام الطلبات، والدفع، والشحن، والاسترجاع.",

        introLabel: "SHOP WITH CONFIDENCE",
        introTitle: "تجربة تسوق واضحة من البداية.",
        introDescription:
          "بنوضحلك أهم الإجراءات المتعلقة بالشراء من متجر وسامة برفيوم، علشان تكون عارف خطوات الطلب والتأكيد والدفع والتوصيل قبل إتمام عملية الشراء.",

        sectionsLabel: "STORE TERMS",
        sectionsTitle: "الشروط الأساسية للمتجر",

        sections: [
          {
            title: "استخدام المتجر",
            description:
              "يوفر متجر وسامة برفيوم إمكانية تصفح العطور وطلب المنتجات المعروضة للبيع بالتجزئة. يُرجى تقديم بيانات صحيحة عند إتمام الطلب، واستخدام الموقع بطريقة مشروعة.",
          },
          {
            title: "الأسعار والطلبات",
            description:
              "تظهر أسعار المنتجات على المتجر، ويتم توضيح تكلفة الشحن حسب المحافظة وإجمالي الطلب شاملًا المنتجات والشحن قبل تأكيد الطلب. قد تتغير الأسعار أو يتغير توفر المنتجات، وفي حالة حدوث أي تغيير يؤثر على طلبك سيتم توضيحه لك قبل اعتماده.",
          },
          {
            title: "طرق الدفع",
            description:
              "يوفر متجر وسامة برفيوم الدفع عند الاستلام فقط. لا يُطلب من العميل تحويل أي مبالغ مقدمًا أو الدفع عبر فودافون كاش أو إنستاباي. يقوم العميل بسداد إجمالي قيمة الطلب، شاملًا تكلفة الشحن، عند استلام الشحنة.",
          },
          {
            title: "تأكيد الطلب",
            description:
              "إرسال الطلب من خلال الموقع لا يعني بدء تجهيزه أو شحنه تلقائيًا. يتواصل فريق وسامة برفيوم مع العميل لمراجعة بيانات الطلب والعنوان وتأكيد التفاصيل، وبعد التأكيد يبدأ تجهيز الطلب وإرساله.",
          },
          {
            title: "الشحن والتوصيل",
            description:
              "يتم شحن الطلبات من خلال شركة بوسطة. تختلف تكلفة الشحن ومدة التوصيل حسب المحافظة والعنوان وخدمات الشحن المتاحة. يتم توضيح تكلفة الشحن والإجمالي النهائي للعميل قبل تأكيد الطلب. يمكنك مراجعة صفحة الشحن والتوصيل لمعرفة المزيد.",
          },
          {
            title: "الاستبدال والاسترجاع",
            description:
              "يمكن طلب الاسترجاع أو الاستبدال خلال 7 أيام من تاريخ استلام الطلب. في حالة تغيير الرأي دون وجود خطأ أو عيب من جانب المتجر، يتحمل العميل تكلفة شحن الإرجاع. أما في حالة استلام منتج خاطئ أو تالف أو به عيب، فتتحمل وسامة برفيوم تكاليف الشحن اللازمة لمعالجة المشكلة. يُرجى التواصل معنا عند وجود مشكلة في الطلب حتى نتمكن من مراجعتها ومساعدتك. وتظل حقوق العميل القانونية محفوظة وفقًا للقوانين المعمول بها.",
          },
          {
            title: "بيانات العملاء والخصوصية",
            description:
              "تُستخدم البيانات التي يقدمها العميل بالقدر اللازم لمعالجة الطلبات والتواصل بشأنها وتنظيم عمليات الشحن والتوصيل، وذلك وفقًا لسياسة الخصوصية المعتمدة. يُرجى مراجعة صفحة سياسة الخصوصية لمعرفة المزيد.",
          },
          {
            title: "تحديث الشروط",
            description:
              "قد يتم تحديث هذه الشروط عند تغيير خدمات المتجر أو إجراءاته التشغيلية. تسري النسخة المنشورة على الموقع من تاريخ تحديثها، مع الحفاظ على الحقوق القانونية للعملاء والالتزامات القائمة وفقًا للقانون.",
          },
        ],

        linksTitle: "صفحات مهمة",
        shippingLink: "الشحن والتوصيل",
        returnsLink: "الاستبدال والاسترجاع",
        privacyLink: "سياسة الخصوصية",

        ctaTitle: "عندك استفسار قبل الطلب؟",
        ctaDescription: "تواصل مع فريق وسامة برفيوم، وهنساعدك في معرفة تفاصيل الطلب والدفع والتوصيل.",
        ctaButton: "تواصل معنا",
        shopButton: "تسوق العطور",
      }
    : {
        eyebrow: "TERMS & CONDITIONS",
        title: "Terms",
        accent: "& Conditions.",
        description:
          "Learn about the essential terms for using Wasama Perfume, placing orders, payment, shipping, and returns.",

        introLabel: "SHOP WITH CONFIDENCE",
        introTitle: "A clear shopping experience from the start.",
        introDescription:
          "We explain the key steps involved in shopping with Wasama Perfume so you can understand the ordering, confirmation, payment, and delivery process before purchasing.",

        sectionsLabel: "STORE TERMS",
        sectionsTitle: "Our store terms",

        sections: [
          {
            title: "Using our store",
            description:
              "Wasama Perfume allows customers to browse and order fragrances for retail purchase. Please provide accurate information during checkout and use the website lawfully.",
          },
          {
            title: "Prices and orders",
            description:
              "Product prices are displayed on the website. Shipping charges are calculated according to the governorate, and the final order total, including products and shipping, is shown before order confirmation. Prices and availability may change, and any change affecting an order will be communicated before acceptance.",
          },
          {
            title: "Payment methods",
            description:
              "Wasama Perfume currently offers cash on delivery only. Customers are not required to make advance payments or transfer money through Vodafone Cash or InstaPay. The full order total, including shipping charges, is paid upon delivery.",
          },
          {
            title: "Order confirmation",
            description:
              "Submitting an order through the website does not automatically mean it is being prepared or shipped. Our team will contact the customer to review the order details and delivery address. Preparation and shipping begin after the order has been confirmed.",
          },
          {
            title: "Shipping and delivery",
            description:
              "Orders are shipped through Bosta. Shipping fees and delivery times vary depending on the governorate, address, and available shipping services. The shipping charge and final order total are shown before order confirmation. Please visit our Shipping & Delivery page for more information.",
          },
          {
            title: "Returns and Exchanges",
            description:
              "Return or exchange requests can be submitted within 7 days of receiving the order. If a customer changes their mind and there is no mistake or defect on our part, the customer is responsible for return shipping costs. If an item is incorrect, damaged, or defective, Wasama Perfume covers the necessary shipping costs to resolve the issue. Please contact us if there is a problem with your order so we can review it and assist you. Customers' statutory rights under applicable law remain unaffected.",
          },
          {
            title: "Customer information and privacy",
            description:
              "Customer information is used as necessary to process orders, communicate with customers, and arrange shipping and delivery in accordance with our Privacy Policy. Please review that page for additional information.",
          },
          {
            title: "Changes to these terms",
            description:
              "These terms may be updated when store services or operating procedures change. The published version takes effect from its update date, while preserving customers' legal rights and existing obligations as required by applicable law.",
          },
        ],

        linksTitle: "Helpful pages",
        shippingLink: "Shipping & Delivery",
        returnsLink: "Returns & Exchanges",
        privacyLink: "Privacy Policy",

        ctaTitle: "Questions before ordering?",
        ctaDescription: "Contact Wasama Perfume for help understanding our ordering, payment, and delivery process.",
        ctaButton: "Contact us",
        shopButton: "Shop Fragrances",
      };

  const relatedLinks = [
    {
      label: content.shippingLink,
      href: `${prefix}/shipping`,
    },
    {
      label: content.returnsLink,
      href: `${prefix}/returns`,
    },
    {
      label: content.privacyLink,
      href: `${prefix}/privacy-policy`,
    },
  ];

  return (
    <main dir={ar ? "rtl" : "ltr"} className="overflow-hidden bg-white text-[#1c1916]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#faf7f2] px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
        <div className="pointer-events-none absolute -top-32 left-0 h-80 w-80 rounded-full bg-[#b8844f]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-[#b8844f]/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl text-center">
          <div className="mb-7 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-[#b8844f]" />
            <span className="text-[11px] font-bold tracking-[0.2em] text-[#b8844f]">{content.eyebrow}</span>
            <span className="h-px w-10 bg-[#b8844f]" />
          </div>

          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-[#d9bf9e] bg-white text-[#b8844f]">
            <ScrollText size={34} strokeWidth={1.4} />
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.4] sm:text-5xl lg:text-6xl">
            {content.title}
            <span className="block text-[#b8844f]">{content.accent}</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#746d65] sm:text-base">{content.description}</p>
        </div>
      </section>

      {/* INTRO */}
      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-8 border-b border-[#eee7dd] pb-16 md:grid-cols-2 md:gap-16">
          <div>
            <p className="mb-5 text-xs font-bold tracking-[0.2em] text-[#b8844f]">{content.introLabel}</p>

            <h2 className="text-3xl font-extrabold leading-[1.5] sm:text-4xl">{content.introTitle}</h2>
          </div>

          <p className="text-base leading-9 text-[#746d65]">{content.introDescription}</p>
        </div>
      </section>

      {/* TERMS */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-5 text-xs font-bold tracking-[0.2em] text-[#b8844f]">{content.sectionsLabel}</p>

            <h2 className="text-3xl font-extrabold sm:text-4xl">{content.sectionsTitle}</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {content.sections.map((section, index) => {
              const Icon = icons[index];

              return (
                <article
                  key={section.title}
                  className="group border border-[#e9dfd2] bg-white p-7 transition-all duration-300 hover:border-[#b8844f]/60 hover:shadow-lg sm:p-9"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center bg-[#faf4eb] text-[#b8844f]">
                      <Icon size={26} strokeWidth={1.5} />
                    </div>

                    <span className="text-xs font-bold text-[#c9b69e]">{String(index + 1).padStart(2, "0")}</span>
                  </div>

                  <h3 className="mb-4 text-xl font-bold">{section.title}</h3>

                  <p className="text-sm leading-8 text-[#746d65]">{section.description}</p>

                  <div className="mt-8 h-px w-10 bg-[#b8844f] transition-all duration-300 group-hover:w-20" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* RELATED LINKS */}
      <section className="bg-[#faf7f2] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 text-xl font-extrabold">{content.linksTitle}</h2>

          <div className="grid gap-4 md:grid-cols-3">
            {relatedLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between gap-4 border border-[#e9dfd2] bg-white p-6 text-sm font-bold transition-colors hover:border-[#b8844f] hover:text-[#b8844f]"
              >
                {item.label}
                <Arrow size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1c1916] px-5 py-20 text-center text-white sm:px-8 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="mb-6 text-xs font-bold tracking-[0.25em] text-[#c9a470]">WASAMA PERFUME</p>

          <h2 className="text-3xl font-extrabold leading-[1.5] sm:text-4xl">{content.ctaTitle}</h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#b9b1a6] sm:text-base">
            {content.ctaDescription}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 w-full items-center justify-center gap-3 bg-[#c9a470] px-7 py-4 text-sm font-bold text-[#1c1916] transition-colors hover:bg-[#e0bc89] sm:w-auto"
            >
              <MessageCircle size={19} />
              {content.ctaButton}
              <Arrow size={18} />
            </a>

            <Link
              href={`${prefix}/products`}
              className="inline-flex min-h-14 w-full items-center justify-center gap-3 border border-white/30 px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-white/10 sm:w-auto"
            >
              {content.shopButton}
              <Arrow size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
