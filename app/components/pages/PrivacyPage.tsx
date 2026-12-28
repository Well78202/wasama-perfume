import Link from "next/link";
import {
  ShieldCheck,
  Database,
  ShoppingBag,
  CreditCard,
  Share2,
  LockKeyhole,
  Cookie,
  UserRoundCheck,
  MessageCircle,
  FileText,
  ArrowUpLeft,
  ArrowUpRight,
} from "lucide-react";

import type { Locale } from "@/lib/translations";
import MetaConsentSettingsButton from "@/app/components/layout/MetaConsentSettingsButton";

type Props = {
  locale: Locale;
};

export default function PrivacyPage({ locale }: Props) {
  const ar = locale === "ar";
  const Arrow = ar ? ArrowUpLeft : ArrowUpRight;
  const prefix = ar ? "" : "/en";

  const whatsappUrl =
    "https://wa.me/201204791050?text=" +
    encodeURIComponent(
      ar
        ? "أهلاً وسامة برفيوم، عندي استفسار عن سياسة الخصوصية وبياناتي."
        : "Hello Wasama Perfume, I have a privacy-related question.",
    );

  const content = ar
    ? {
        eyebrow: "PRIVACY POLICY",
        title: "خصوصيتك",
        accent: "مهمة عندنا.",
        description:
          "بنوضحلك البيانات اللي بنحتاجها أثناء استخدام متجر وسامة برفيوم، وإزاي بنستخدمها لحماية طلبك وتسهيل تجربة التسوق.",
        introLabel: "YOUR PRIVACY MATTERS",
        introTitle: "الوضوح والثقة جزء من تجربة وسامة.",
        introDescription:
          "بنحرص على التعامل مع بياناتك بالقدر اللازم لتقديم خدمات المتجر، وتنفيذ طلباتك، والتواصل معاك بخصوص الشحن وخدمة العملاء، مع مراعاة حقوقك المتعلقة ببياناتك الشخصية.",
        sectionsLabel: "OUR PRIVACY PRACTICES",
        sectionsTitle: "كيف نتعامل مع بياناتك؟",
        sections: [
          {
            title: "البيانات التي نجمعها",
            description:
              "عند تقديم طلب، قد نحتاج إلى اسمك ورقم هاتفك وعنوان التوصيل وتفاصيل المنتجات المطلوبة. وقد تتم معالجة بعض البيانات التقنية اللازمة لتشغيل الموقع وتحسين أدائه وحمايته.",
            icon: "database",
          },
          {
            title: "استخدام البيانات",
            description:
              "نستخدم بياناتك لمعالجة الطلب، ومراجعة تفاصيله، والتواصل معك لتأكيده، وتجهيز الشحنة، وتنسيق التوصيل، والرد على استفساراتك المتعلقة بخدمات المتجر.",
            icon: "shopping",
          },
          {
            title: "بيانات الدفع",
            description:
              "تتم معالجة الدفع بالطريقة التي تختارها من الخيارات المتاحة عند إتمام الطلب. عند اختيار التحويل عبر فودافون كاش أو إنستاباي، نستخدم بيانات التحويل وإيصال الدفع لتأكيد الطلب.",
            icon: "payment",
          },
          {
            title: "مشاركة البيانات",
            description:
              "قد تتم مشاركة البيانات الضرورية لتنفيذ طلبك مع شركة الشحن بوسطة، مثل اسم المستلم ورقم الهاتف وعنوان التوصيل، وكذلك مع مزودي الخدمات التقنية الذين يساعدون في تشغيل الموقع، وذلك في حدود ما يلزم لتقديم الخدمة.",
            icon: "share",
          },
          {
            title: "حماية المعلومات",
            description:
              "نعمل على حماية بيانات العملاء من الوصول أو الاستخدام غير المصرح به، ونتخذ تدابير مناسبة بحسب طبيعة البيانات والخدمات المستخدمة. ومع ذلك، لا يمكن ضمان أمان نقل البيانات أو تخزينها عبر الإنترنت بصورة مطلقة.",
            icon: "security",
          },
          {
            title: "ملفات تعريف الارتباط",
            description:
              "نستخدم التخزين الضروري لوظائف الموقع، ونستخدم Meta Pixel بعد موافقتك فقط لقياس الزيارات وأحداث التسوق وتحسين الإعلانات. عند إرسال حدث Purchase عبر CAPI، نرسل أيضًا معلومات تقنية محدودة عن المتصفح اللازمة للحدث. يمكنك السماح بالتتبع أو رفضه أو تغيير اختيارك من إعدادات ملفات التتبع في هذه الصفحة. لا نرسل إلى Meta اسمك أو رقم هاتفك أو عنوانك أو بيانات الدفع.",
            icon: "cookies",
          },
          {
            title: "حقوقك وطلباتك",
            description:
              "يمكنك التواصل معنا للاستفسار عن بياناتك الشخصية أو طلب تصحيحها أو حذفها، مع مراعاة الالتزامات القانونية وسجلات الطلبات التي قد يلزم الاحتفاظ بها. سنتعامل مع طلبك وفقًا للقوانين المعمول بها.",
            icon: "rights",
          },
          {
            title: "تحديث السياسة",
            description:
              "قد نقوم بتحديث سياسة الخصوصية عند تطوير خدمات المتجر أو تغيير طريقة التعامل مع البيانات. سيتم نشر النسخة المحدثة على هذه الصفحة مع توضيح تاريخ آخر تحديث.",
            icon: "document",
          },
        ],
        noticeTitle: "خصوصيتك مسؤوليتنا",
        notice:
          "نطلب البيانات الضرورية فقط لتقديم خدمات المتجر وتنفيذ الطلبات والتواصل مع العملاء. يُرجى التأكد من صحة بيانات التواصل وعنوان التوصيل عند تقديم الطلب، والتواصل معنا إذا كان لديك أي استفسار أو طلب متعلق ببياناتك الشخصية.",
        contactTitle: "عندك سؤال عن بياناتك؟",
        contactDescription: "تقدر تتواصل مع وسامة برفيوم للاستفسار عن الخصوصية أو طلب مراجعة بياناتك الشخصية.",
        contactButton: "تواصل عبر واتساب",
        termsButton: "الشروط والأحكام",
      }
    : {
        eyebrow: "PRIVACY POLICY",
        title: "Your privacy",
        accent: "matters to us.",
        description:
          "Learn what information Wasama Perfume needs when you use our store and how it is used to process your orders and support your shopping experience.",
        introLabel: "YOUR PRIVACY MATTERS",
        introTitle: "Transparency and trust are part of Wasama.",
        introDescription:
          "We aim to handle your information only as needed to provide our store services, fulfill orders, and communicate with you about delivery and customer support, while respecting your rights regarding personal information.",
        sectionsLabel: "OUR PRIVACY PRACTICES",
        sectionsTitle: "How we handle your information",
        sections: [
          {
            title: "Information we collect",
            description:
              "When you place an order, we may need your name, phone number, delivery address, and order details. Limited technical information may also be processed to operate, improve, and protect the website.",
            icon: "database",
          },
          {
            title: "How we use information",
            description:
              "We use your information to process your order, review its details, contact you for confirmation, prepare your shipment, arrange delivery, and respond to customer service inquiries.",
            icon: "shopping",
          },
          {
            title: "Payment information",
            description:
              "Payment is handled through the method you select from the options available at checkout. If you choose Vodafone Cash or InstaPay, we use the transfer details and receipt to verify payment.",
            icon: "payment",
          },
          {
            title: "Information sharing",
            description:
              "Information necessary to fulfill your order may be shared with Bosta, our shipping provider, such as the recipient's name, phone number, and delivery address. Necessary information may also be processed by technical service providers that help operate our website.",
            icon: "share",
          },
          {
            title: "Information security",
            description:
              "We work to protect customer information against unauthorized access or use and apply appropriate safeguards based on the nature of the information and services involved. However, no online transmission or storage system can be guaranteed completely secure.",
            icon: "security",
          },
          {
            title: "Cookies and similar technologies",
            description:
              "We use essential storage for site functions and, only with your consent, Meta Pixel to measure visits and shopping events and improve advertising. For a Purchase sent through CAPI, we also send limited browser information needed for the event. You can accept or reject tracking, or change your choice using the tracking preferences control on this page. We do not send your name, phone number, address, or payment details to Meta.",
            icon: "cookies",
          },
          {
            title: "Your data rights",
            description:
              "You may contact us to ask about your personal information or request its correction or deletion, subject to legal obligations and order records that may need to be retained. We will handle your request in accordance with applicable law.",
            icon: "rights",
          },
          {
            title: "Policy updates",
            description:
              "We may update this Privacy Policy as our services or data practices change. The updated version will be published on this page together with its latest update date.",
            icon: "document",
          },
        ],
        noticeTitle: "Your privacy matters to us",
        notice:
          "We aim to request only the information needed to provide our store services, fulfill orders, and communicate with customers. Please make sure your contact details and delivery address are accurate, and contact us if you have any questions or requests concerning your personal information.",
        contactTitle: "Questions about your data?",
        contactDescription:
          "Contact Wasama Perfume with privacy inquiries or requests relating to your personal information.",
        contactButton: "Chat on WhatsApp",
        termsButton: "Terms & Conditions",
      };

  const icons = {
    database: Database,
    shopping: ShoppingBag,
    payment: CreditCard,
    share: Share2,
    security: LockKeyhole,
    cookies: Cookie,
    rights: UserRoundCheck,
    document: FileText,
  };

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
            <ShieldCheck size={34} strokeWidth={1.4} />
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

      {/* PRIVACY SECTIONS */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-5 text-xs font-bold tracking-[0.2em] text-[#b8844f]">{content.sectionsLabel}</p>
            <h2 className="text-3xl font-extrabold sm:text-4xl">{content.sectionsTitle}</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {content.sections.map((section, index) => {
              const Icon = icons[section.icon as keyof typeof icons];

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

      {/* NOTICE */}
      <section className="bg-[#faf7f2] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto flex max-w-5xl items-start gap-5 border-s-4 border-[#b8844f] bg-white p-7 sm:p-10">
          <ShieldCheck size={28} className="shrink-0 text-[#b8844f]" />

          <div>
            <h2 className="mb-4 text-xl font-extrabold">{content.noticeTitle}</h2>
            <p className="text-sm leading-8 text-[#746d65]">{content.notice}</p>
            <MetaConsentSettingsButton locale={locale} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1c1916] px-5 py-20 text-center text-white sm:px-8 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="mb-6 text-xs font-bold tracking-[0.25em] text-[#c9a470]">WASAMA PERFUME</p>

          <h2 className="text-3xl font-extrabold leading-[1.5] sm:text-4xl">{content.contactTitle}</h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#b9b1a6] sm:text-base">
            {content.contactDescription}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 w-full items-center justify-center gap-3 bg-[#c9a470] px-7 py-4 text-sm font-bold text-[#1c1916] transition-colors hover:bg-[#e0bc89] sm:w-auto"
            >
              <MessageCircle size={19} />
              {content.contactButton}
              <Arrow size={18} />
            </a>

            <Link
              href={`${prefix}/terms`}
              className="inline-flex min-h-14 w-full items-center justify-center gap-3 border border-white/30 px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-white/10 sm:w-auto"
            >
              {content.termsButton}
              <Arrow size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
