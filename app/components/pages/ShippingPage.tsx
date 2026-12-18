
import Link from "next/link";
import {
  Truck,
  PackageCheck,
  ClipboardCheck,
  MapPin,
  MessageCircle,
  ArrowUpLeft,
  ArrowUpRight,
  Clock3,
  ShieldCheck,
  Banknote,
  PhoneCall,
} from "lucide-react";

import type { Locale } from "@/lib/translations";

type Props = {
  locale: Locale;
};

export default function ShippingPage({ locale }: Props) {
  const ar = locale === "ar";
  const Arrow = ar ? ArrowUpLeft : ArrowUpRight;
  const prefix = ar ? "" : "/en";

  const whatsappUrl =
    "https://wa.me/201204791050?text=" +
    encodeURIComponent(
      ar
        ? "أهلاً وسامة برفيوم، عايز أستفسر عن الشحن والتوصيل."
        : "Hello Wasama Perfume, I have a shipping question."
    );


const content = ar
  ? {
      eyebrow: "SHIPPING & DELIVERY",
      title: "طلبك في الطريق",
      accent: "إليك بكل اهتمام.",
      description:
        "في وسامة برفيوم بنحرص إن كل تفاصيل طلبك تكون واضحة، من تكلفة الشحن وحتى تأكيد الطلب واستلامه.",

      stepsLabel: "ORDER JOURNEY",
      stepsTitle: "رحلة طلبك",

      steps: [
        {
          title: "اختيار المنتجات",
          description:
            "اختار العطور اللي بتحبها وأضفها للسلة، وبعدها أدخل بيانات التوصيل والمحافظة.",
        },
        {
          title: "معرفة تكلفة الشحن",
          description:
            "تظهر تكلفة الشحن حسب المحافظة من خلال بوسطة، مع توضيح إجمالي المنتجات والشحن قبل تأكيد الطلب.",
        },
        {
          title: "تأكيد الطلب",
          description:
            "فريق وسامة هيتواصل معاك لمراجعة بيانات الطلب وعنوان التوصيل وتأكيد الأوردر قبل التجهيز والشحن.",
        },
        {
          title: "الشحن والدفع عند الاستلام",
          description:
            "بعد تأكيد الطلب، هنجهزه ونرسله عن طريق بوسطة. هتدفع إجمالي قيمة الطلب شامل الشحن عند الاستلام.",
        },
      ],

      detailsLabel: "DELIVERY INFORMATION",
      detailsTitle: "معلومات مهمة عن التوصيل",

      details: [
        {
          title: "شركة الشحن",
          description:
            "يتم توصيل جميع الطلبات من خلال شركة بوسطة (Bosta)، حسب المناطق والمحافظات المتاحة لديها.",
        },
        {
          title: "مدة التوصيل",
          description:
            "مدة التوصيل بتختلف حسب المحافظة والمنطقة وعنوان الاستلام، ويمكنك التواصل معانا لمعرفة المدة المتوقعة.",
        },
        {
          title: "تكلفة الشحن والإجمالي",
          description:
            "تظهر تكلفة الشحن حسب المحافظة قبل تأكيد الطلب، مع توضيح إجمالي المنتجات وتكلفة الشحن والمبلغ النهائي المطلوب عند الاستلام.",
        },
        {
          title: "متابعة الطلب",
          description:
            "تقدر تتواصل معانا عبر واتساب للاستفسار عن حالة طلبك أو متابعة الشحنة، مع ذكر رقم الطلب إن وجد.",
        },
      ],

      noticeTitle: "الدفع عند الاستلام فقط",
      notice:
        "وسامة برفيوم بتوفر الدفع عند الاستلام فقط. مش مطلوب منك تحويل أي مبالغ مقدمًا. بعد تسجيل الطلب، فريقنا هيتواصل معاك لتأكيد الأوردر والعنوان قبل التجهيز والشحن. هتدفع إجمالي المنتجات بالإضافة إلى تكلفة الشحن الموضحة عند استلام طلبك.",

      ctaTitle: "عندك سؤال عن الشحن؟",
      ctaDescription:
        "فريق وسامة برفيوم جاهز لمساعدتك في استفسارات التوصيل وتأكيد ومتابعة طلبك.",
      ctaButton: "تواصل معنا على واتساب",
      shopButton: "تسوق العطور",
    }
  : {
      eyebrow: "SHIPPING & DELIVERY",
      title: "Your order is on",
      accent: "its way to you.",
      description:
        "At Wasama Perfume, we make sure every detail is clear, from shipping costs to order confirmation and delivery.",

      stepsLabel: "ORDER JOURNEY",
      stepsTitle: "Your order journey",

      steps: [
        {
          title: "Choose your products",
          description:
            "Choose your favorite fragrances, add them to your cart, and enter your delivery details and governorate.",
        },
        {
          title: "View shipping costs",
          description:
            "Shipping fees are calculated according to your governorate through Bosta. The full product and shipping total is displayed before order confirmation.",
        },
        {
          title: "Order confirmation",
          description:
            "Our Wasama team will contact you to review your order and delivery details and confirm your order before preparation and shipping.",
        },
        {
          title: "Shipping & cash on delivery",
          description:
            "Once confirmed, your order will be prepared and shipped through Bosta. You pay the full order total, including shipping, upon delivery.",
        },
      ],

      detailsLabel: "DELIVERY INFORMATION",
      detailsTitle: "Important delivery information",

      details: [
        {
          title: "Shipping company",
          description:
            "All orders are delivered through Bosta, subject to the governorates and areas covered by its delivery service.",
        },
        {
          title: "Delivery times",
          description:
            "Delivery times vary depending on your governorate, area, and delivery address. Contact us for an estimated delivery timeframe.",
        },
        {
          title: "Shipping fees & total",
          description:
            "Shipping fees are displayed according to your governorate before order confirmation, together with the product total and final amount due upon delivery.",
        },
        {
          title: "Order tracking",
          description:
            "You can contact us through WhatsApp to ask about your order status or shipment updates. Please provide your order number if available.",
        },
      ],

      noticeTitle: "Cash on delivery only",
      notice:
        "Wasama Perfume accepts cash on delivery only. No advance payment or bank transfer is required. After you place your order, our team will contact you to confirm your order and delivery address before preparation and shipping. You pay the full product total plus the displayed shipping fee when your order arrives.",

      ctaTitle: "Questions about delivery?",
      ctaDescription:
        "Our Wasama Perfume team is ready to help with shipping questions, order confirmation, and tracking.",
      ctaButton: "Chat on WhatsApp",
      shopButton: "Shop Fragrances",
    };

  const stepIcons = [
    ClipboardCheck,
    Banknote,
    PhoneCall,
    PackageCheck,
  ];

  const detailIcons = [Truck, Clock3, MapPin, MessageCircle];

  return (
    <main
      dir={ar ? "rtl" : "ltr"}
      className="overflow-hidden bg-white text-[#1c1916]"
    >
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#faf7f2] px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
        <div className="pointer-events-none absolute -top-32 left-0 h-80 w-80 rounded-full bg-[#b8844f]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-[#b8844f]/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl text-center">
          <div className="mb-7 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-[#b8844f]" />
            <span className="text-[11px] font-bold tracking-[0.2em] text-[#b8844f]">
              {content.eyebrow}
            </span>
            <span className="h-px w-10 bg-[#b8844f]" />
          </div>

          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-[#d9bf9e] bg-white text-[#b8844f]">
            <Truck size={34} strokeWidth={1.4} />
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.4] sm:text-5xl lg:text-6xl">
            {content.title}
            <span className="block text-[#b8844f]">
              {content.accent}
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#746d65] sm:text-base">
            {content.description}
          </p>
        </div>
      </section>

      {/* ORDER JOURNEY */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <p className="mb-5 text-xs font-bold tracking-[0.2em] text-[#b8844f]">
              {content.stepsLabel}
            </p>

            <h2 className="text-3xl font-extrabold sm:text-4xl">
              {content.stepsTitle}
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {content.steps.map((step, index) => {
              const Icon = stepIcons[index];

              return (
                <div
                  key={step.title}
                  className="relative border border-[#e9dfd2] bg-white p-7 transition-all duration-300 hover:border-[#b8844f]/60 hover:shadow-lg sm:p-8"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center bg-[#faf4eb] text-[#b8844f]">
                      <Icon size={26} strokeWidth={1.5} />
                    </div>

                    <span className="text-sm font-bold text-[#c9b69e]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mb-4 text-lg font-bold">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-8 text-[#746d65]">
                    {step.description}
                  </p>

                  <div className="mt-8 h-px w-10 bg-[#b8844f]" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DELIVERY DETAILS */}
      <section className="bg-[#faf7f2] px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <p className="mb-5 text-xs font-bold tracking-[0.2em] text-[#b8844f]">
              {content.detailsLabel}
            </p>

            <h2 className="text-3xl font-extrabold leading-[1.4] sm:text-4xl">
              {content.detailsTitle}
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {content.details.map((detail, index) => {
              const Icon = detailIcons[index];

              return (
                <div
                  key={detail.title}
                  className="flex items-start gap-5 border border-[#e9dfd2] bg-white p-7 sm:p-9"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#faf4eb] text-[#b8844f]">
                    <Icon size={23} strokeWidth={1.5} />
                  </div>

                  <div>
                    <h3 className="mb-3 text-lg font-bold">
                      {detail.title}
                    </h3>

                    <p className="text-sm leading-8 text-[#746d65]">
                      {detail.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* IMPORTANT NOTICE */}
          <div className="mt-8 flex items-start gap-4 border-s-4 border-[#b8844f] bg-white p-7 sm:p-9">
            <ShieldCheck
              size={27}
              className="shrink-0 text-[#b8844f]"
            />

            <div>
              <h3 className="mb-3 text-lg font-bold">
                {content.noticeTitle}
              </h3>

              <p className="text-sm leading-8 text-[#746d65]">
                {content.notice}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="bg-[#1c1916] px-5 py-20 text-center text-white sm:px-8 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="mb-6 text-xs font-bold tracking-[0.25em] text-[#c9a470]">
            WASAMA PERFUME
          </p>

          <h2 className="text-3xl font-extrabold leading-[1.5] sm:text-4xl">
            {content.ctaTitle}
          </h2>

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
