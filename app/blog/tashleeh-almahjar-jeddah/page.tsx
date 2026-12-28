import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  MessageCircle,
  Phone,
} from "lucide-react";
import Footer from "../../components/layout/Footer";
import WhatsAppLink from "../../components/WhatsAppLink";

const PHONE_DISPLAY = "0508374454";
const PHONE_TEL = "+966508374454";

const FAQS = [
  {
    question: "هل تشترون السيارات المصدومة في المحجر وحي الجامعة؟",
    answer:
      "نعم، نشتري السيارات المصدومة والتالفة والمتعطلة والسكراب في المحجر وحي الجامعة وفي الأحياء القريبة، ونرتب سحبها بسطحة مجانية.",
  },
  {
    question: "كيف يتم تحديد سعر السيارة التالفة؟",
    answer:
      "يعتمد السعر على الموديل والسنة وحالة المحرك والقير والقطع الصالحة وحجم الضرر ومدى اكتمال السيارة، ونوضح عرضًا مقترحًا بعد مراجعة الصور.",
  },
  {
    question: "هل السحب من المحجر أو حي الجامعة مجاني؟",
    answer:
      "نعم، نوفر سحبًا مجانيًا بسطحة من موقعك داخل المحجر وحي الجامعة والأحياء القريبة عند إتمام اتفاق البيع.",
  },
  {
    question: "هل تشمل الخدمة إسقاط اللوحات؟",
    answer:
      "نعم، عند شراء السيارة نتولى متابعة إسقاطها وتسقيط اللوحات عبر أبشر وفق حالة الاستمارة والمستندات. لا نقدم إسقاطًا منفصلًا دون شراء السيارة.",
  },
];

export const metadata: Metadata = {
  title: {
    absolute:
      "تشليح المحجر وحي الجامعة بجدة — شراء السيارات التالفة كاش بأعلى سعر | 0508374454 | قيّمها كار",
  },
  description:
    "تشليح المحجر وحي الجامعة في جدة لشراء السيارات التالفة والمصدومة والسكراب بأعلى سعر كاش، مع سحب مجاني من الحي وإسقاط اللوحات عند البيع. اتصل 0508374454.",
  alternates: {
    canonical: "https://qeemahcar.com/blog/tashleeh-almahjar-jeddah",
  },
  openGraph: {
    title:
      "تشليح المحجر وحي الجامعة بجدة — شراء السيارات التالفة كاش بأعلى سعر | 0508374454 | قيّمها كار",
    description:
      "تشليح المحجر وحي الجامعة في جدة لشراء السيارات التالفة والمصدومة والسكراب بأعلى سعر كاش، مع سحب مجاني من الحي وإسقاط اللوحات عند البيع. اتصل 0508374454.",
    url: "https://qeemahcar.com/blog/tashleeh-almahjar-jeddah",
    siteName: "قيّمها كار لشراء السيارات المصدومة وإسقاط المركبات في جدة",
    locale: "ar_SA",
    type: "article",
  },
};

export default function TashleehAlMahjarJeddahArticle() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://qeemahcar.com/blog/tashleeh-almahjar-jeddah#article",
        headline:
          "تشليح المحجر وحي الجامعة — نشتري سيارتك التالفة كاش",
        description:
          "دليل شراء السيارات التالفة والمصدومة والسكراب في المحجر وحي الجامعة وجنوب جدة مع التثمين والسحب والدفع والإسقاط.",
        datePublished: "2026-12-28T10:00:00+03:00",
        dateModified: "2026-12-28T10:00:00+03:00",
        author: {
          "@type": "Organization",
          name: "قيّمها كار لشراء السيارات المصدومة وإسقاط المركبات في جدة",
          url: "https://qeemahcar.com",
        },
        publisher: {
          "@id": "https://qeemahcar.com/#autodealer",
        },
        mainEntityOfPage:
          "https://qeemahcar.com/blog/tashleeh-almahjar-jeddah",
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "الرئيسية",
            item: "https://qeemahcar.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "المدونة",
            item: "https://qeemahcar.com/blog",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "تشليح المحجر وحي الجامعة",
            item: "https://qeemahcar.com/blog/tashleeh-almahjar-jeddah",
          },
        ],
      },
    ],
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#090e17] text-slate-100 pt-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-6">
        <nav
          aria-label="مسار الصفحة"
          className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-400"
        >
          <Link
            href="/"
            className="hover:text-[#38bdf8] transition-colors flex items-center gap-1"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            <span>الرئيسية</span>
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-[#38bdf8] transition-colors">
            المدونة
          </Link>
          <span>/</span>
          <span className="text-[#38bdf8] font-semibold">
            تشليح المحجر وحي الجامعة
          </span>
        </nav>
      </div>

      <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#131f33] via-[#0f172a] to-[#090e17] p-6 sm:p-10 lg:p-14 shadow-2xl">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#38bdf8] mb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#38bdf8]/10 border border-[#38bdf8]/30 px-3.5 py-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>دليل تشليح المحجر وحي الجامعة</span>
            </span>
            <span className="inline-flex items-center gap-1 text-slate-400 font-medium">
              <Calendar className="w-3.5 h-3.5" />
              <span>ديسمبر 2026</span>
            </span>
            <span className="inline-flex items-center gap-1 text-slate-400 font-medium">
              <Clock className="w-3.5 h-3.5" />
              <span>وقت القراءة: 5 دقائق</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.3] text-white max-w-4xl">
            تشليح المحجر وحي الجامعة — نشتري سيارتك التالفة كاش
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300 max-w-4xl">
            إذا كانت سيارتك المصدومة أو المتعطلة متوقفة في المحجر أو حي الجامعة،
            يمكنك تحويلها إلى مبلغ كاش من دون انتظار الإصلاح أو البحث عن مشتري
            داخل السوق. نغطي المحجر، حي الجامعة، غليل، الوزيرية، والقريات،
            ونرتب التثمين والسحب والدفع حسب أقرب موقع وحالة السطحة المتاحة.
            نشتري السيارات التالفة والمصدومة والمتعطلة والسكراب، ونقدّم عرضًا
            واضحًا بعد مراجعة صور المركبة وموديلها وحالتها. مع سحب مجاني من
            موقعك داخل المنطقة، لا تحتاج إلى نقل السيارة بنفسك أو تحمل رسوم إضافية.
          </p>

          <div className="mt-8 space-y-8">
            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                ماذا نشتري في المحجر وحي الجامعة؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                نشتري حالات متعددة من المركبات التي لا يعود إصلاحها مناسبًا أو
                مجديًا، ونقيّمها بحسب حالتها الفعلية وقطعها القابلة للاستفادة.
                وتشمل قائمة السيارات المقبولة:
              </p>
              <ul className="mt-4 list-disc space-y-2 pr-6 text-sm sm:text-base leading-relaxed text-slate-300">
                <li>السيارات المصدومة من الأمام أو الخلف أو الجانب.</li>
                <li>السيارات التالفة بالكامل أو المتضررة بشدة في الهيكل والشاصي.</li>
                <li>السيارات المتعطلة بعطل مكينة أو قير أو مشاكل تقنية أخرى.</li>
                <li>السيارات القديمة والسكراب التي وصلت إلى نهاية عمرها التشغيلي.</li>
                <li>السيارات المحروقة أو المتوقفة التي تحتاج إلى سطحة لنقلها.</li>
              </ul>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                يتغير السعر بحسب الماركة والموديل والسنة وحالة المحرك والقير،
                وحجم الضرر والقيمة المحتملة للقطع السليمة ومدى اكتمال السيارة.
                لذلك نحتاج صورًا واضحة وإجابة دقيقة عن الأجزاء الناقصة أو المفقودة
                قبل تثبيت عرض مناسب للحالة الفعلية.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                خطوات بيع سيارتك في المحجر وحي الجامعة
              </h2>
              <ol className="mt-4 list-decimal space-y-4 pr-6 text-sm sm:text-base leading-relaxed text-slate-300">
                <li>
                  <strong className="text-white">أرسل الصور عبر واتساب:</strong>{" "}
                  صوّر السيارة من الأمام والخلف والجانبين، وأرسل صورًا مقربة لمكان
                  الصدمة أو العطل، مع الموديل والسنة والموقع داخل جدة.
                </li>
                <li>
                  <strong className="text-white">استلم التقييم المقترح:</strong>{" "}
                  نراجع الصور والحالة والقطع السليمة ونعطيك مبلغًا مبدئيًا بناءً
                  على المعلومات المتوفرة.
                </li>
                <li>
                  <strong className="text-white">اتفق على السعر والموعد:</strong>{" "}
                  إذا وافقت على العرض، نحدد وقت المعاينة أو الاستلام ونوضح مكان
                  التسليم وطريقة السداد.
                </li>
                <li>
                  <strong className="text-white">المعاينة والدفع كاش:</strong>{" "}
                  تتم مراجعة الحالة عند الحضور، وبعد اتفاق الطرفين تستلم المبلغ
                  كاش في نفس الموعد إذا تطابق الوصف مع الواقع.
                </li>
                <li>
                  <strong className="text-white">السحب المجاني من موقعك:</strong>{" "}
                  تصل السطحة إلى المحجر أو حي الجامعة أو أحد الأحياء القريبة،
                  ويتم سحب المركبة مجانًا بعد اكتمال التسليم والدفع.
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                شراء مع إسقاط اللوحات عبر أبشر عند البيع
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                الإسقاط متاح ضمن عملية شراء السيارة فقط، وليس كخدمة منفصلة.
                عند الاتفاق واستلام السيارة، نتابع إجراءات إسقاطها وتسقيط اللوحات
                عبر أبشر بحسب حالة الاستمارة والمستندات المتطلبة. نوضح لك ما يلزم
                من بيانات أو رمز تحقق قبل التسليم، ونساعد على إخراج المركبة بشكل
                رسمي من سجلك المروري بعد اكتمال الإجراءات.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                إذا كنت تريد معرفة الخدمات العامة للشراء والتقييم في مناطق جدة،
                يمكنك مراجعة{" "}
                <Link
                  href="/tashleeh-jeddah"
                  className="text-[#38bdf8] underline font-semibold"
                >
                  تشليح جدة
                </Link>{" "}
                أو الاطلاع على دليل{" "}
                <Link
                  href="/blog/tashleeh-south-jeddah"
                  className="text-[#38bdf8] underline font-semibold"
                >
                  تشليح جنوب جدة
                </Link>{" "}
                لمراجعة تفاصيل أحياء جنوب جدة وخطوات السحب والبيع.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-4">
                أسئلة شائعة
              </h2>
              <div className="space-y-4">
                {FAQS.map((item) => (
                  <div
                    key={item.question}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                  >
                    <h3 className="text-base font-bold text-[#38bdf8]">
                      {item.question}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="mt-10 rounded-3xl border border-[#38bdf8]/30 bg-gradient-to-r from-[#0f172a] to-[#132a46] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl font-extrabold text-white">
                عندك سيارة تالفة في المحجر أو حي الجامعة؟
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                أرسل صور سيارتك وموقعها على واتساب 0508374454. نوفر التثمين،
                السحب بسطحة مجانية والدفع كاش عند الاتفاق، مع إسقاط اللوحات عند
                شراء السيارة.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <WhatsAppLink
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-500 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>تواصل عبر واتساب</span>
              </WhatsAppLink>
              <a
                href={`tel:${PHONE_TEL}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#38bdf8] px-6 py-3 text-sm font-bold text-slate-950 hover:bg-sky-300 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span dir="ltr">{PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}
