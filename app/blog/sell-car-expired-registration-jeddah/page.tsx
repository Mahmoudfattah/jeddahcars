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
    question: "هل يمكن بيع سيارة استمارتها منتهية في جدة؟",
    answer:
      "نعم، يمكن بيع السيارة منتهية الاستمارة ونشتريها بحالتها مع سحب مجاني، ونوضح المستندات والإجراءات اللازمة قبل الاتفاق.",
  },
  {
    question: "هل يشترط تجديد الاستمارة قبل البيع؟",
    answer:
      "ليس دائمًا؛ حالة الاستمارة تؤثر في الإجراءات، لكن شراء السيارة وإسقاط اللوحات يمكن ترتيبه بحسب المستندات وحالة المركبة.",
  },
  {
    question: "هل يلزم وجود الاستمارة الأصلية؟",
    answer:
      "يفضل توفر الاستمارة أو بياناتها الواضحة، مع الهوية ورمز التحقق عند الحاجة لإتمام إجراء إسقاط السيارة عبر أبشر.",
  },
  {
    question: "هل إسقاط اللوحات متاح منفردًا؟",
    answer:
      "لا، الإسقاط يتم عند شراء السيارة منك مع اكتمال البيع؛ لا نقدم خدمة إسقاط منفصلة بدون شراء المركبة.",
  },
];

export const metadata: Metadata = {
  title: {
    absolute:
      "بيع سيارة منتهية الاستمارة في جدة — نشتريها كاش ونخلص الإجراءات | 0508374454 | قيّمها كار",
  },
  description:
    "نشتري السيارات منتهية الاستمارة في جدة بأعلى سعر كاش، مع تقييم عبر واتساب وسحب مجاني وشراء السيارة مع إسقاط اللوحات عند البيع. اتصل 0508374454.",
  alternates: {
    canonical:
      "https://qeemahcar.com/blog/sell-car-expired-registration-jeddah",
  },
  openGraph: {
    title:
      "بيع سيارة منتهية الاستمارة في جدة — نشتريها كاش ونخلص الإجراءات | 0508374454 | قيّمها كار",
    description:
      "نشتري السيارات منتهية الاستمارة في جدة بأعلى سعر كاش، مع تقييم عبر واتساب وسحب مجاني وشراء السيارة مع إسقاط اللوحات عند البيع. اتصل 0508374454.",
    url: "https://qeemahcar.com/blog/sell-car-expired-registration-jeddah",
    siteName: "قيّمها كار لشراء السيارات المصدومة وإسقاط المركبات في جدة",
    locale: "ar_SA",
    type: "article",
  },
};

export default function SellExpiredRegistrationJeddahArticle() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id":
          "https://qeemahcar.com/blog/sell-car-expired-registration-jeddah#article",
        headline: "بيع سيارة منتهية الاستمارة في جدة",
        description:
          "دليل بيع السيارات منتهية الاستمارة في جدة بالتقييم والسحب والدفع والإجراءات المرتبطة بالإسقاط.",
        datePublished: "2026-12-30T10:00:00+03:00",
        dateModified: "2026-12-30T10:00:00+03:00",
        author: {
          "@type": "Organization",
          name: "قيّمها كار لشراء السيارات المصدومة وإسقاط المركبات في جدة",
          url: "https://qeemahcar.com",
        },
        publisher: {
          "@id": "https://qeemahcar.com/#autodealer",
        },
        mainEntityOfPage:
          "https://qeemahcar.com/blog/sell-car-expired-registration-jeddah",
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
            name: "بيع سيارة منتهية الاستمارة في جدة",
            item:
              "https://qeemahcar.com/blog/sell-car-expired-registration-jeddah",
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
            بيع سيارة منتهية الاستمارة
          </span>
        </nav>
      </div>

      <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#131f33] via-[#0f172a] to-[#090e17] p-6 sm:p-10 lg:p-14 shadow-2xl">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#38bdf8] mb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#38bdf8]/10 border border-[#38bdf8]/30 px-3.5 py-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>دليل بيع السيارات منتهية الاستمارة</span>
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
            بيع سيارة منتهية الاستمارة في جدة
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300 max-w-4xl">
            وجود استمارة منتهية لا يمنع دائمًا بيع السيارة، لكنه يتطلب وضوحًا في
            البيانات والمستندات وتحديد الطريقة النظامية لإتمام البيع. إذا كانت
            سيارتك مصدومة، تالفة، متعطلة، قديمة، أو لا تعمل، فيمكن تقييمها وشراؤها
            بحالتها في جدة من دون تجديدها قبل الاتفاق. نراجع الصور والموديل وحالة
            الاستمارة والقطع السليمة، ثم نقدم عرضًا مقترحًا ونرتب المعاينة والسحب
            والدفع كاش. عند شراء السيارة منك، يمكن ترتيب إسقاط اللوحات عبر أبشر عند
            البيع، ولا نقدم هذه الخدمة منفصلة دون شراء المركبة.
          </p>

          <div className="mt-8 space-y-8">
            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                هل يمكن بيع سيارة منتهية الاستمارة؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                نعم، يمكن بيع السيارة منتهية الاستمارة عندما تتوافر هوية المالك
                والبيانات والمستندات اللازمة لاتفاق المعاملة والإجراء النظامي. حالة
                الاستمارة وحدها لا تغيّر سعر السوق بشكل واحد؛ قيمة التثمين تعتمد
                أيضًا على الموديل والسنة وحالة المحرك والقير والهيكل والقطع القابلة
                للاستفادة.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                قد نحتاج إلى مطابقة بيانات المالك وربما رقم اللوحة والموديل، كما نوضح
                قبل التسليم ما يلزم من رمز تحقق أبشر أو مستند إضافي بحسب حالة السيارة.
                إن كانت الاستمارة مفقودة، نراجع البدائل المتاحة ونوضح لك المتطلبات قبل
                تنظيم موعد السحب.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                الأوراق المطلوبة
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                تجهيز المستندات يختصر الوقت ويقلل وجود تأخير في الاتفاق أو السحب.
                المستندات التي عادةً نحتاجها عند شراء سيارة منتهية الاستمارة هي:
              </p>
              <ul className="mt-4 list-disc space-y-2 pr-6 text-sm sm:text-base leading-relaxed text-slate-300">
                <li>الاستمارة إن كانت متوفرة، حتى لو كانت منتهية منذ فترة.</li>
                <li>هوية المالك ورقم الجوال المسجل؛ ويجب مطابقة بيانات الطرفين قدر الإمكان.</li>
                <li>بيانات السيارة الواضحة: الموديل والسنة واللون ورقم اللوحة إن وجد.</li>
                <li>رمز التحقق من أبشر عند الحاجة لإتمام إجراءات البيع والإسقاط.</li>
              </ul>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                لا ننصح بإخفاء حالة الاستمارة أو إرسال معلومات غير دقيقة، لأن ذلك قد
                يؤثر في التقييم ويؤخر ترتيب المعاينة والإسقاط. بعد الاستفسار نوضح لك
                ما يلزم قبل قدوم المندوب أو السطحة.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                خطوات البيع
              </h2>
              <ol className="mt-4 list-decimal space-y-4 pr-6 text-sm sm:text-base leading-relaxed text-slate-300">
                <li>
                  <strong className="text-white">أرسل الصور عبر واتساب:</strong>{" "}
                  صوّر الأمام والخلف والجانبين ومكان الضرر أو العطل، وارسل بيانات
                  الموديل والسنة وحالة الاستمارة وموقع السيارة في جدة.
                </li>
                <li>
                  <strong className="text-white">استلم التقييم المقترح:</strong>{" "}
                  نراجع حالة السيارة والقطع السليمة ونحدد عرضًا مبدئيًا يوضح اعتماد
                  السعر على الحالة الفعلية وليس الاستمارة وحدها.
                </li>
                <li>
                  <strong className="text-white">المعاينة وتثبيت السعر:</strong>{" "}
                  عند اتفاقنا معك، نحدد موعد المعاينة ونفحص السيارة. إذا تطابق الوصف،
                  تثبت قيمة البيع النهائية قبل التسليم.
                </li>
                <li>
                  <strong className="text-white">الدفع كاش والسحب:</strong>{" "}
                  تستلم المبلغ كاش عند الاتفاق، وتصل السطحة مجانية من موقعك داخل
                  جدة وتسحب المركبة بعد اكتمال التسليم.
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                شراء مع إسقاط اللوحات عبر أبشر عند البيع
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                الإسقاط منتهية الاستمارة يتم ضمن شراء السيارة، وليس كخدمة مستقلة.
                بعد اكتمال اتفاق البيع وتسليم المركبة والسداد، نتابع إسقاطها وتسقيط
                اللوحات عبر أبشر بحسب المستندات وحالتها. نوضح لك ما يلزم مسبقًا،
                ويكون الهدف خروج السيارة رسميًا من سجلك المروري.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                لمعرفة تفاصيل الشراء والإجراءات، يمكنك مراجعة{" "}
                <Link
                  href="/isqat-markabat-jeddah"
                  className="text-[#38bdf8] underline font-semibold"
                >
                  شراء سيارات مع إسقاط فوري بجدة
                </Link>{" "}
                أو قراءة{" "}
                <Link
                  href="/blog/sell-damaged-car-steps-jeddah"
                  className="text-[#38bdf8] underline font-semibold"
                >
                  بيع سيارة مصدومة خطوة بخطوة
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
                عندك سيارة منتهية الاستمارة؟
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                أرسل صور السيارة والموديل وحالة الاستمارة عبر واتساب 0508374454.
                نوفر تقييمًا كاشًا، وسحبًا مجانيًا، وشراء السيارة مع إسقاط اللوحات
                عند البيع.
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
