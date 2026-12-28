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
    question: "هل تشترون السيارات المصدومة في جنوب جدة؟",
    answer:
      "نعم، نشتري السيارات المصدومة والتالفة والمتعطلة في جنوب جدة، ونرتب سحبها بسطحة مجانية من موقعها.",
  },
  {
    question: "كيف يتم تقييم السيارة قبل الاتفاق؟",
    answer:
      "ترسل صور السيارة والموديل والحالة عبر واتساب، ونعطيك تقييمًا مبدئيًا ونوضح السعر المقترح بعد مراجعة البيانات.",
  },
  {
    question: "هل السحب من أحياء جنوب جدة مجاني؟",
    answer:
      "نعم، السحب بسطحة مجانية من موقعك داخل أحياء جنوب جدة عند إتمام شراء السيارة والدفع المتفق عليه.",
  },
  {
    question: "هل يمكن إسقاط اللوحات بعد شراء السيارة؟",
    answer:
      "نعم، عند شراء السيارة نتولى متابعة إسقاطها وتسقيط اللوحات عبر أبشر وفق حالة الاستمارة والمستندات. لا نقدم إسقاطًا منفصلًا دون شراء السيارة.",
  },
];

export const metadata: Metadata = {
  title: {
    absolute:
      "تشليح جنوب جدة — شراء السيارات التالفة والمصدومة كاش بأعلى سعر | 0508374454 | قيّمها كار",
  },
  description:
    "تشليح جنوب جدة لشراء السيارات التالفة والمصدومة والسكراب بأعلى سعر كاش، مع سحب مجاني من أحياء جنوب جدة وإسقاط اللوحات عند البيع. اتصل 0508374454.",
  alternates: {
    canonical: "https://qeemahcar.com/blog/tashleeh-south-jeddah",
  },
  openGraph: {
    title:
      "تشليح جنوب جدة — شراء السيارات التالفة والمصدومة كاش بأعلى سعر | 0508374454 | قيّمها كار",
    description:
      "تشليح جنوب جدة لشراء السيارات التالفة والمصدومة والسكراب بأعلى سعر كاش، مع سحب مجاني من أحياء جنوب جدة وإسقاط اللوحات عند البيع. اتصل 0508374454.",
    url: "https://qeemahcar.com/blog/tashleeh-south-jeddah",
    siteName: "قيّمها كار لشراء السيارات المصدومة وإسقاط المركبات في جدة",
    locale: "ar_SA",
    type: "article",
  },
};

export default function TashleehSouthJeddahArticle() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://qeemahcar.com/blog/tashleeh-south-jeddah#article",
        headline:
          "تشليح جنوب جدة — نشتري سيارتك التالفة والمصدومة كاش",
        description:
          "دليل شراء السيارات التالفة والمصدومة والسكراب في أحياء جنوب جدة مع التثمين والسحب والدفع والإسقاط.",
        datePublished: "2026-12-24T10:00:00+03:00",
        dateModified: "2026-12-24T10:00:00+03:00",
        author: {
          "@type": "Organization",
          name: "قيّمها كار لشراء السيارات المصدومة وإسقاط المركبات في جدة",
          url: "https://qeemahcar.com",
        },
        publisher: {
          "@id": "https://qeemahcar.com/#autodealer",
        },
        mainEntityOfPage:
          "https://qeemahcar.com/blog/tashleeh-south-jeddah",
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
            name: "تشليح جنوب جدة",
            item: "https://qeemahcar.com/blog/tashleeh-south-jeddah",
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
            تشليح جنوب جدة
          </span>
        </nav>
      </div>

      <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#131f33] via-[#0f172a] to-[#090e17] p-6 sm:p-10 lg:p-14 shadow-2xl">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#38bdf8] mb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#38bdf8]/10 border border-[#38bdf8]/30 px-3.5 py-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>دليل تشليح جنوب جدة</span>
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
            تشليح جنوب جدة — نشتري سيارتك التالفة كاش
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300 max-w-4xl">
            إذا كانت سيارتك المصدومة أو المتعطلة مركونة في أحد أحياء جنوب جدة،
            قد يكون بيعها أسهل من انتظار الإصلاح أو تشغيلها مجددًا. نوفر خدمة
            شراء السيارات في الخمرة، المحجر، غليل، الوزيرية، القريات،
            الثعالبة، مدائن الفهد، وحي الجامعة، مع تقييم سريع والسحب بسطحة
            مجانية والدفع كاش عند الاتفاق. نشتري كذلك السيارات التالفة والسكراب
            والتشليح، ونرتب الموعد ومكان الاستلام بحسب قرب المنطقة وتوفر السطحة.
            يمكنك إرسال صور السيارة والموديل وحالتها عبر واتساب للحصول على عرض
            مبدئي واضح قبل الحضور.
          </p>

          <div className="mt-8 space-y-8">
            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                ماذا نشتري في جنوب جدة؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                نشتري أنواعًا مختلفة من السيارات التي لم تعد مجدية للإصلاح أو
                استخدامها، ونبني التثمين على الحالة الفعلية والقطع القابلة
                للاستفادة. يشمل ذلك:
              </p>
              <ul className="mt-4 list-disc space-y-2 pr-6 text-sm sm:text-base leading-relaxed text-slate-300">
                <li>السيارات المصدومة من الأمام أو الخلف أو الجانب.</li>
                <li>السيارات التالفة بالكامل أو المتضررة في الهيكل والشاصي.</li>
                <li>السيارات المتعطلة بعطل مكينة أو جيربوكس أو إطارات ومكونات أخرى.</li>
                <li>السيارات القديمة والسكراب والتشليح التي وصلت إلى نهاية عمرها التشغيلي.</li>
                <li>السيارات المتوقفة أمام المنزل أو داخل الورشة أو الموقف، مع ترتيب السحب منها.</li>
              </ul>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                يختلف السعر حسب الماركة والموديل والسنة وحالة المحرك والقير والقطع
                الصالحة، ومدى اكتمال السيارة. لذلك من المهم إرسال صور واضحة من
                الجهات الأربعة ومن مكان الضرر، وذكر أي قطع ناقصة أو تغيير سابق
                في المكونات.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                خطوات بيع سيارتك في جنوب جدة
              </h2>
              <ol className="mt-4 list-decimal space-y-4 pr-6 text-sm sm:text-base leading-relaxed text-slate-300">
                <li>
                  <strong className="text-white">أرسل الصور عبر واتساب:</strong>{" "}
                  صوّر الأمام والخلف والجانبين ومكان العطل أو الصدمة، وأرسل
                  الموديل والسنة والموقع في حي الخمرة أو أي حي آخر في جنوب جدة.
                </li>
                <li>
                  <strong className="text-white">استلم التقييم الأولي:</strong>{" "}
                  نراجع الصور والبيانات ونحدد العرض المقترح بناءً على حالة السيارة
                  وقطعها القابلة للاستفادة.
                </li>
                <li>
                  <strong className="text-white">اتفق على السعر والموعد:</strong>{" "}
                  عند قبول العرض، نرتب معاينة أو استلام مباشر ونوضح توقيت وصول
                  السطحة ومكان التسليم.
                </li>
                <li>
                  <strong className="text-white">السحب والدفع كاش:</strong>{" "}
                  تصل السطحة مجانًا إلى موقعك، وتستلم قيمة السيارة كاش عند
                  الاتفاق وبعد اكتمال تسليمها.
                </li>
                <li>
                  <strong className="text-white">متابعة الإجراءات النظامية:</strong>{" "}
                  عند شراء السيارة منك، يمكننا متابعة إسقاطها وتسقيط اللوحات عبر
                  أبشر وفق المستندات وحالة الاستمارة.
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                شراء مع إسقاط اللوحات عبر أبشر عند البيع
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                الإسقاط ليس خدمة منفصلة؛ يتم عند شراء السيارة منك، ويكون هدفه
                إخراج المركبة من سجل مالكها بعد الاتفاق وتسليمها والسداد. ننظّم
                الخطوات المتعلقة بالإسقاط وتسقيط اللوحات عبر أبشر، ونوضح المستندات
                المطلوبة وحالة الاستمارة قبل يوم التسليم. وبعد اكتمال الإجراء،
                تتأكد من خروج السيارة رسميًا من سجلك المروري.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                لمزيد من التفاصيل، اطّلع على{" "}
                <Link
                  href="/tashleeh-jeddah"
                  className="text-[#38bdf8] underline font-semibold"
                >
                  تشليح جدة
                </Link>{" "}
                لمراجعة أنواع السيارات والخطوات العامة للبيع والتقييم والسحب،
                أو تصفح{" "}
                <Link
                  href="/blog/tashleeh-alkhamrah-jeddah"
                  className="text-[#38bdf8] underline font-semibold"
                >
                  تشليح الخمرة جنوب جدة
                </Link>{" "}
                لمعرفة تفاصيل خدمة المناطق القريبة، أو{" "}
                <Link
                  href="/blog/tashleeh-almahjar-jeddah"
                  className="text-[#38bdf8] underline font-semibold"
                >
                  تشليح المحجر وحي الجامعة
                </Link>
                .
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
                عندك سيارة تالفة في جنوب جدة؟
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                أرسل صور سيارتك وموقعك على واتساب 0508374454. نوفر التثمين،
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
