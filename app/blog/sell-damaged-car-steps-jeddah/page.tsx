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
    question: "هل أستطيع بيع سيارتي المصدومة مباشرة عبر الصور؟",
    answer:
      "نعم، تبدأ العملية بإرسال صور واضحة عبر واتساب للحصول على تقييم مقترح، ثم تثبت المعاينة السعر النهائي قبل السداد والسحب.",
  },
  {
    question: "هل يتم خصم سعر السطحة أو الإسقاط من المبلغ؟",
    answer:
      "السحب من موقعك داخل جدة مجاني، ولا يتم خصم رسوم السطحة عند الاتفاق. إسقاط اللوحات يتم عند شراء السيارة ولا نقدم خدمة إسقاط منفصلة.",
  },
  {
    question: "هل يمكن بيع السيارة إذا كانت الاستمارة منتهية؟",
    answer:
      "نعم، نشتري السيارة بحالة الاستمارة المنتهية ونوضح المستندات والإجراءات اللازمة لإتمام البيع والإسقاط عبر أبشر.",
  },
  {
    question: "كم تستغرق عملية البيع والسحب؟",
    answer:
      "قد تتم في نفس اليوم عند وضوح الصور والمستندات وتوفر الموعد والسطحة؛ يشمل التقييم والمعاينة والدفع والسحب حسب الاتفاق.",
  },
];

export const metadata: Metadata = {
  title: {
    absolute:
      "بيع سيارة مصدومة في جدة خطوة بخطوة — تقييم فوري ودفع كاش | 0508374454 | قيّمها كار",
  },
  description:
    "دليل بيع سيارتك المصدومة في جدة: إرسال الصور، التقييم الفوري، المعاينة، الدفع كاش، والسحب المجاني مع إسقاط اللوحات عند البيع. اتصل 0508374454.",
  alternates: {
    canonical: "https://qeemahcar.com/blog/sell-damaged-car-steps-jeddah",
  },
  openGraph: {
    title:
      "بيع سيارة مصدومة في جدة خطوة بخطوة — تقييم فوري ودفع كاش | 0508374454 | قيّمها كار",
    description:
      "دليل بيع سيارتك المصدومة في جدة: إرسال الصور، التقييم الفوري، المعاينة، الدفع كاش، والسحب المجاني مع إسقاط اللوحات عند البيع. اتصل 0508374454.",
    url: "https://qeemahcar.com/blog/sell-damaged-car-steps-jeddah",
    siteName: "قيّمها كار لشراء السيارات المصدومة وإسقاط المركبات في جدة",
    locale: "ar_SA",
    type: "article",
  },
};

export default function SellDamagedCarStepsJeddahArticle() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id":
          "https://qeemahcar.com/blog/sell-damaged-car-steps-jeddah#article",
        headline: "بيع سيارة مصدومة في جدة خطوة بخطوة",
        description:
          "دليل عملي لبيع السيارة المصدومة في جدة من الصور والتقييم إلى المعاينة والدفع والسحب والإسقاط.",
        datePublished: "2026-12-29T10:00:00+03:00",
        dateModified: "2026-12-29T10:00:00+03:00",
        author: {
          "@type": "Organization",
          name: "قيّمها كار لشراء السيارات المصدومة وإسقاط المركبات في جدة",
          url: "https://qeemahcar.com",
        },
        publisher: {
          "@id": "https://qeemahcar.com/#autodealer",
        },
        mainEntityOfPage:
          "https://qeemahcar.com/blog/sell-damaged-car-steps-jeddah",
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
            name: "بيع سيارة مصدومة في جدة",
            item:
              "https://qeemahcar.com/blog/sell-damaged-car-steps-jeddah",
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
            بيع سيارة مصدومة في جدة
          </span>
        </nav>
      </div>

      <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#131f33] via-[#0f172a] to-[#090e17] p-6 sm:p-10 lg:p-14 shadow-2xl">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#38bdf8] mb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#38bdf8]/10 border border-[#38bdf8]/30 px-3.5 py-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>دليل بيع السيارة المصدومة</span>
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
            بيع سيارة مصدومة في جدة خطوة بخطوة
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300 max-w-4xl">
            بيع السيارة المصدومة يكون أسرع وأسهل عندما تبدأ بمعلومات وصور واضحة،
            وتفهم ماذا سيحدث من التقييم حتى استلام المبلغ والسحب. بدل التنقل بين
            تشاليح متعددة، يمكنك إرسال صور سيارتك عبر واتساب 0508374454 والحصول
            على عرض مقترح بناءً على الموديل وحجم الضرر وحالة المحرك والقير والقطع
            السليمة. بعد الاتفاق، تتم المعاينة وتثبيت السعر، وتستلم الكاش وتُسحب
            السيارة بسطحة مجانية من موقعك داخل جدة. كما يمكن ترتيب شراء السيارة
            وإسقاط اللوحات عبر أبشر عند البيع، وليس كخدمة منفصلة.
          </p>

          <div className="mt-8 space-y-8">
            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                الخطوات بالترتيب
              </h2>
              <ol className="mt-4 list-decimal space-y-4 pr-6 text-sm sm:text-base leading-relaxed text-slate-300">
                <li>
                  <strong className="text-white">أرسل الصور عبر واتساب:</strong>{" "}
                  صوّر السيارة من الجهات الأربع — الأمام والخلف واليمين واليسار —
                  وأرسل صورة مقربة لمكان الصدمة والأطراف المتضررة. ذكّر الموديل،
                  سنة الصنع، حالة الاستمارة، وموقع السيارة داخل جدة.
                </li>
                <li>
                  <strong className="text-white">استلم تقييمًا مقترحًا:</strong>{" "}
                  نراجع الصور ونقارن حالة الهيكل والمحرك والقير والقطع السليمة،
                  ثم نوضح مبلغًا مبدئيًا ونذكر أي تفاصيل إضافية تحتاجها المعاينة.
                </li>
                <li>
                  <strong className="text-white">المعاينة وتثبيت السعر:</strong>{" "}
                  نحدد موعدًا مناسبًا ونفحص حالة السيارة الفعلية. إذا تطابق الوصف،
                  يتم تثبيت السعر النهائي قبل التسليم ولا يضاف عليه أي انتظار إضافي.
                </li>
                <li>
                  <strong className="text-white">الدفع كاش:</strong>{" "}
                  عند الاتفاق واستلام المستندات المطلوبة، تستلم كامل قيمة السيارة
                  كاش، وبعد تأكيد التسليم والسداد نجهز لنقلها.
                </li>
                <li>
                  <strong className="text-white">السحب المجاني بالسطحة:</strong>{" "}
                  تصل السطحة إلى منزلك أو موقع الحادث أو الورشة داخل جدة، وتسحب
                  السيارة مجانًا من مكانها بعد اكتمال البيع.
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                الأوراق المطلوبة
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                تجهيز المستندات مبكرًا يختصر وقت المعاملة ويساعد على إتمام إجراءات
                البيع والإسقاط بشكل منظم. عادةً يلزم التأكد مما يلي:
              </p>
              <ul className="mt-4 list-disc space-y-2 pr-6 text-sm sm:text-base leading-relaxed text-slate-300">
                <li>
                  الاستمارة الأصلية إن كانت متوفرة، ووضوح بيانات المركبة عليها.
                </li>
                <li>
                  الهوية أو إثبات هوية المالك، مع مطابقة البيانات للمستندات قدر الإمكان.
                </li>
                <li>
                  معرفة حالة الاستمارة: سارية أو منتهية، وذكر ذلك بصراحة عند إرسال الصور.
                </li>
                <li>
                  رمز التحقق من أبشر عند الحاجة لإتمام إجراء إسقاط السيارة بعد الشراء.
                </li>
              </ul>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                إذا كانت الاستمارة منتهية أو لا توجد الاستمارة، لا يعني ذلك دائمًا
                توقف عملية البيع، لكنه يستلزم مراجعة البيانات والأصل المتوفر وخطوات
                الإجراء النظامي قبل وصول السطحة.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                أخطاء تخفض السعر أو تؤخر البيع
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                بعض الأخطاء الصغيرة قد تغيّر العرض الأولي أو تؤخر موعد المعاينة.
                تجنب الآتي حتى تحصل على تثمين أقرب للحالة الفعلية:
              </p>
              <ul className="mt-4 list-disc space-y-2 pr-6 text-sm sm:text-base leading-relaxed text-slate-300">
                <li>إرسال صور بعيدة أو مظلمة لا تظهر حجم الصدمة أو العطل.</li>
                <li>عدم تصوير الجهات الأربع ومكان الضرر الأساسي بصور منفصلة.</li>
                <li>إخفاء قطع ناقصة من المحرك أو القير أو الأبواب أو الإطارات.</li>
                <li>ذكر موديل أو سنة غير دقيقة دون مطابقة لوحة أو استمارة واضحة.</li>
                <li>تأخير ذكر أن الاستمارة منتهية أو أن السيارة لا تعمل ولا تتحرك.</li>
                <li>الاتفاق على موعد قبل التأكد من توافر الهوية والاستمارة والمالك.</li>
              </ul>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                الوصف الصادق يسرّع المعاينة ويقلل وجود فروق مفاجئة عند الحضور،
                ويعطي فرصة لتثبيت سعر مناسب لحالتها دون خصم غير واضح.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                شراء مع إسقاط اللوحات عبر أبشر عند البيع
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                الإسقاط ليس خدمة مستقلة؛ يتم عند شراء السيارة منك مع اكتمال التسليم
                والدفع. نتابع إسقاط المركبة وتسقيط اللوحات عبر أبشر بحسب المستندات
                وحالة الاستمارة، ونوضح لك المستلزمات قبل الموعد. بعد اكتمال الإجراء،
                تخرج السيارة رسميًا من سجلك المروري ولا تبقى مسؤولية اللوحات عليك.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                لمزيد من التفاصيل، راجع{" "}
                <Link
                  href="/car-valuation-guide-jeddah"
                  className="text-[#38bdf8] underline font-semibold"
                >
                  طريقة تقييم سيارتك المصدومة
                </Link>{" "}
                لمعرفة العوامل التي تؤثر في السعر، أو{" "}
                <Link
                  href="/damaged-cars-jeddah"
                  className="text-[#38bdf8] underline font-semibold"
                >
                  شراء سيارات متعطلة ومصدومة في جدة
                </Link>
                {" "}، وأيضًا{" "}
                <Link
                  href="/blog/sell-car-expired-registration-jeddah"
                  className="text-[#38bdf8] underline font-semibold"
                >
                  بيع سيارة منتهية الاستمارة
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
                جاهز تبدأ بيع سيارتك المصدومة؟
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                أرسل صور السيارة والموديل وحجم الصدمة عبر واتساب 0508374454.
                نوفر التقييم السريع والمعاينة والدفع كاش والسحب المجاني، مع
                إسقاط اللوحات عند شراء السيارة.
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
