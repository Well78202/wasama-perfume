
import Link from "next/link";
import {
  ArrowLeftRight,
  PackageCheck,
  MessageCircle,
  ClipboardList,
  ShieldCheck,
  SearchCheck,
  ArrowUpLeft,
  ArrowUpRight,
  AlertCircle,
  HelpCircle,
} from "lucide-react";

import type { Locale } from "@/lib/translations";

type Props = {
  locale: Locale;
};

export default function ReturnsPage({ locale }: Props) {
  const ar = locale === "ar";
  const Arrow = ar ? ArrowUpLeft : ArrowUpRight;
  const prefix = ar ? "" : "/en";

  const whatsappUrl =
    "https://wa.me/201204791050?text=" +
    encodeURIComponent(
      ar
        ? "أهلاً وسامة برفيوم، عندي استفسار بخصوص استبدال أو استرجاع طلب."
        : "Hello Wasama Perfume, I have a question about an exchange or return."
    );

  const content = ar
    ? {
        eyebrow: "RETURNS & EXCHANGES",
        title: "رضاك يهمنا.",
        accent: "وحقك محفوظ معانا.",
        description:
          "في وسامة برفيوم بنحرص إن تجربتك تكون مميزة. ولو احتجت استبدال أو استرجاع طلبك، وفرنالك سياسة واضحة وإجراءات بسيطة تضمن حقك.",
        introLabel: "OUR COMMITMENT",
        introTitle: "ثقتك في وسامة مسؤوليتنا.",
        introDescription:
          "بنلتزم بمراجعة طلبات الاستبدال والاسترجاع بكل اهتمام، وتقديم الحل المناسب وفق السياسة الموضحة أدناه، مع الحفاظ على حقوق المستهلك المقررة قانونًا.",

        stepsLabel: "HOW IT WORKS",
        stepsTitle: "إزاي تقدم طلب استبدال أو استرجاع؟",
        steps: [
          {
            title: "تواصل معانا",
            description:
              "تواصل مع فريق وسامة عبر واتساب خلال 7 أيام من تاريخ استلام الطلب.",
          },
          {
            title: "ابعت بيانات الطلب",
            description:
              "ابعت رقم الطلب واسم المنتج وسبب الاستبدال أو الاسترجاع، مع صور توضيحية عند الحاجة.",
          },
          {
            title: "مراجعة الطلب",
            description:
              "هنراجع تفاصيل طلبك ونحدد الإجراء المناسب وفق سياسة الاستبدال والاسترجاع.",
          },
          {
            title: "تنفيذ الطلب",
            description:
              "بعد مراجعة الطلب، هنتواصل معاك لتنسيق إجراءات الاستبدال أو الاسترجاع.",
          },
        ],

        infoLabel: "RETURN POLICY",
        infoTitle: "سياسة الاستبدال والاسترجاع",
        info: [
          {
            title: "مدة الاستبدال والاسترجاع",
            description:
              "يمكنك طلب الاستبدال أو الاسترجاع خلال 7 أيام من تاريخ استلام الطلب.",
          },
          {
            title: "تكلفة شحن الإرجاع",
            description:
              "في حالة رغبتك في إرجاع الطلب دون وجود خطأ من المتجر، يتحمل العميل تكلفة شحن الإرجاع.",
          },
          {
            title: "المنتج التالف أو غير المطابق",
            description:
              "لو استلمت منتجًا تالفًا أو مختلفًا عن طلبك، تواصل معانا لمراجعة الحالة، وتتحمل وسامة تكلفة الشحن اللازمة لمعالجة المشكلة.",
          },
          {
            title: "حالة المنتج",
            description:
              "تتم مراجعة حالة المنتج وسبب طلب الاسترجاع أو الاستبدال وفقًا لطبيعة الحالة والحقوق القانونية المقررة للمستهلك.",
          },
        ],

        noticeTitle: "لو استلمت عبوة مكسورة أو تالفة",
        notice:
          "تواصل معانا عبر واتساب ووضح المشكلة، ويفضل إرسال صور للمنتج والعبوة لمساعدتنا في مراجعة الحالة بسرعة. هنتولى متابعة المشكلة وتنسيق الحل المناسب، بما في ذلك الاستبدال أو الاسترجاع وفقًا للحالة.",

        faqLabel: "COMMON QUESTIONS",
        faqTitle: "أسئلة شائعة",
        faqs: [
          {
            question: "خلال كام يوم أقدر أطلب استرجاع أو استبدال؟",
            answer:
              "تقدر تقدم طلب الاسترجاع أو الاستبدال خلال 7 أيام من تاريخ استلام الطلب.",
          },
          {
            question: "مين بيتحمل تكلفة شحن الإرجاع؟",
            answer:
              "في حالة تغيير الرأي أو إرجاع الطلب دون وجود خطأ من المتجر، يتحمل العميل تكلفة شحن الإرجاع. أما لو المنتج تالف أو غير مطابق للطلب، تتحمل وسامة تكلفة الشحن.",
          },
          {
            question: "إيه اللي أعمله لو المنتج وصل مكسور؟",
            answer:
              "تواصل معانا عبر واتساب، وابعت صور واضحة للمنتج والعبوة إن أمكن، وهنراجع الحالة ونتولى تنسيق الحل المناسب.",
          },
          {
            question: "إزاي أتابع طلب الاسترجاع أو الاستبدال؟",
            answer:
              "تواصل مع فريق خدمة العملاء على واتساب، وشارك رقم الطلب علشان نقدر نتابع معاك.",
          },
        ],

        ctaTitle: "محتاج مساعدة في طلبك؟",
        ctaDescription:
          "فريق وسامة جاهز يساعدك في طلبات الاستبدال والاسترجاع، ويجاوب على كل استفساراتك.",
        ctaButton: "تواصل عبر واتساب",
        shopButton: "العودة للتسوق",
      }
    : {
        eyebrow: "RETURNS & EXCHANGES",
        title: "Your satisfaction matters.",
        accent: "Your rights come first.",
        description:
          "At Wasama Perfume, we want you to enjoy every purchase. If you need to return or exchange an order, our clear policy makes the process simple.",

        introLabel: "OUR COMMITMENT",
        introTitle: "Your trust is our responsibility.",
        introDescription:
          "We carefully review every return and exchange request and provide the appropriate solution according to our policy and applicable consumer protection rights.",

        stepsLabel: "HOW IT WORKS",
        stepsTitle: "How to request a return or exchange",
        steps: [
          {
            title: "Contact our team",
            description:
              "Contact Wasama Perfume through WhatsApp within 7 days of receiving your order.",
          },
          {
            title: "Share your order details",
            description:
              "Provide your order number, product name, reason for the request, and photos if necessary.",
          },
          {
            title: "Request review",
            description:
              "Our team will review your request and determine the appropriate next steps.",
          },
          {
            title: "Complete the process",
            description:
              "After reviewing your request, we will contact you to coordinate the return or exchange.",
          },
        ],

        infoLabel: "RETURN POLICY",
        infoTitle: "Return and exchange policy",
        info: [
          {
            title: "Return and exchange period",
            description:
              "You can request a return or exchange within 7 days of receiving your order.",
          },
          {
            title: "Return shipping costs",
            description:
              "If you decide to return an order without an error on our part, the customer is responsible for return shipping costs.",
          },
          {
            title: "Damaged or incorrect products",
            description:
              "If you receive a damaged or incorrect product, contact us for a review. Wasama covers the necessary shipping costs to resolve the issue.",
          },
          {
            title: "Product condition",
            description:
              "The product condition and reason for the return or exchange will be reviewed according to the circumstances and applicable consumer rights.",
          },
        ],

        noticeTitle: "What if my package arrives damaged?",
        notice:
          "Contact us through WhatsApp and explain the issue. Photos of the product and packaging are helpful when available. Our team will review the case and coordinate an appropriate solution, including a replacement or return where applicable.",

        faqLabel: "COMMON QUESTIONS",
        faqTitle: "Frequently asked questions",
        faqs: [
          {
            question: "How long do I have to request a return or exchange?",
            answer:
              "You can request a return or exchange within 7 days of receiving your order.",
          },
          {
            question: "Who pays for return shipping?",
            answer:
              "For change-of-mind returns or returns not caused by an error on our part, the customer covers return shipping. If the product is damaged or incorrect, Wasama covers the shipping costs.",
          },
          {
            question: "What if my product arrives broken?",
            answer:
              "Contact us through WhatsApp and send clear photos of the product and packaging if possible. We will review the case and coordinate an appropriate solution.",
          },
          {
            question: "How can I follow up on my request?",
            answer:
              "Contact our customer service team through WhatsApp and share your order number so we can assist you.",
          },
        ],

        ctaTitle: "Need help with your order?",
        ctaDescription:
          "Our Wasama team is ready to assist you with returns and exchanges and answer your questions.",
        ctaButton: "Chat on WhatsApp",
        shopButton: "Continue Shopping",
      };

  const stepIcons = [
    MessageCircle,
    ClipboardList,
    SearchCheck,
    PackageCheck,
  ];

  const infoIcons = [
    ClipboardList,
    ArrowLeftRight,
    PackageCheck,
    ShieldCheck,
  ];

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
            <ArrowLeftRight size={34} strokeWidth={1.4} />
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

      {/* INTRO */}
      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-8 border-b border-[#eee7dd] pb-16 md:grid-cols-2 md:gap-16">
          <div>
            <p className="mb-5 text-xs font-bold tracking-[0.2em] text-[#b8844f]">
              {content.introLabel}
            </p>
            <h2 className="text-3xl font-extrabold leading-[1.5] sm:text-4xl">
              {content.introTitle}
            </h2>
          </div>

          <p className="text-base leading-9 text-[#746d65]">
            {content.introDescription}
          </p>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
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
                  className="border border-[#e9dfd2] bg-[#faf7f2] p-7 transition-all duration-300 hover:border-[#b8844f]/60 hover:bg-white hover:shadow-lg sm:p-8"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center bg-white text-[#b8844f]">
                      <Icon size={25} strokeWidth={1.5} />
                    </div>
                    <span className="text-sm font-bold text-[#c9b69e]">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mb-4 text-lg font-bold">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-8 text-[#746d65]">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INFORMATION */}
      <section className="bg-[#faf7f2] px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <p className="mb-5 text-xs font-bold tracking-[0.2em] text-[#b8844f]">
              {content.infoLabel}
            </p>
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              {content.infoTitle}
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {content.info.map((item, index) => {
              const Icon = infoIcons[index];

              return (
                <div
                  key={item.title}
                  className="flex items-start gap-5 border border-[#e9dfd2] bg-white p-7 sm:p-9"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#faf4eb] text-[#b8844f]">
                    <Icon size={23} strokeWidth={1.5} />
                  </div>

                  <div>
                    <h3 className="mb-3 text-lg font-bold">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-8 text-[#746d65]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex items-start gap-4 border-s-4 border-[#b8844f] bg-white p-7 sm:p-9">
            <AlertCircle
              size={26}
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

      {/* FAQ */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <p className="mb-5 text-xs font-bold tracking-[0.2em] text-[#b8844f]">
              {content.faqLabel}
            </p>
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              {content.faqTitle}
            </h2>
          </div>

          <div className="space-y-4">
            {content.faqs.map((faq) => (
              <div
                key={faq.question}
                className="border border-[#e9dfd2] bg-white p-6 sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <HelpCircle
                    size={22}
                    className="mt-1 shrink-0 text-[#b8844f]"
                  />
                  <div>
                    <h3 className="mb-3 text-base font-bold sm:text-lg">
                      {faq.question}
                    </h3>
                    <p className="text-sm leading-8 text-[#746d65]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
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
