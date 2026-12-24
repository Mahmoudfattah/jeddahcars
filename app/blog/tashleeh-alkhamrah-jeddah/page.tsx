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
    question: "هل تشترون السيارات المصدومة في الخمرة جنوب جدة؟",
    answer:
      "نعم، نشتري السيارات المصدومة والتالفة والمتعطلة في الخمرة وجنوب جدة، ونرتب سحبها بسطحة مجانية من موقعها.",
  },
  {
    question: "كيف يتم التقييم قبل البيع؟",
    answer:
      "أرسل صور السيارة وموديلها وحالتها عبر واتساب، ونرجع لك بتثمين مقترح وبعد الاتفاق ترتب السطحة والدفع.",
  },
  {
    question: "هل يمكن إسقاط السيارة بعد شرائها؟",
    answer:
      "نعم، نتولى متابعة إجراءات إسقاط المركبة واللوحات عبر أبشر حسب حالة الاستمارة والمستندات.",
  },
  {
    question: "هل السحب من الخمرة مجاني؟",
    answer:
      "نعم، السحب بسطحة مجانية من موقعك داخل الخمرة أو جنوب جدة، ويكون الدفع كاش عند الاتفاق.",
  },
];

export const metadata: Metadata = {
  title: {
    absolute:
      "تشليح الخمرة جنوب جدة — شراء السيارات التالفة والمصدومة كاش بأعلى سعر | 0508374454 | قيّمها كار",
  },
  description:
    "تشليح الخمرة جنوب جدة يشتري سيارتك التالفة أو المصدومة كاش بأعلى سعر، مع سحب مجاني من موقعك وإسقاط فوري عبر أبشر. اتصل أو واتساب 0508374454.",
  alternates: {
    canonical: "https://qeemahcar.com/blog/tashleeh-alkhamrah-jeddah",
  },
  openGraph: {
    title:
      "تشليح الخمرة جنوب جدة — شراء السيارات التالفة والمصدومة كاش بأعلى سعر | 0508374454 | قيّمها كار",
    description:
      "تشليح الخمرة جنوب جدة يشتري سيارتك التالفة أو المصدومة كاش بأعلى سعر، مع سحب مجاني من موقعك وإسقاط فوري عبر أبشر. اتصل أو واتساب 0508374454.",
    url: "https://qeemahcar.com/blog/tashleeh-alkhamrah-jeddah",
    siteName: "قيّمها كار لشراء السيارات المصدومة وإسقاط المركبات في جدة",
    locale: "ar_SA",
    type: "article",
  },
};

export default function TashleehAlKhamrahJeddahArticle() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id":
          "https://qeemahcar.com/blog/tashleeh-alkhamrah-jeddah#article",
        headline:
          "تشليح الخمرة جنوب جدة — نشتري سيارتك التالفة والمصدومة كاش",
        description:
          "دليل بيع السيارات المصدومة والتالفة والسكراب في الخمرة وجنوب جدة مع التثمين والسحب والدفع والإسقاط.",
        datePublished: "2026-12-14T10:00:00+03:00",
        dateModified: "2026-12-14T10:00:00+03:00",
        author: {
          "@type": "Organization",
          name: "قيّمها كار لشراء السيارات المصدومة وإسقاط المركبات في جدة",
          url: "https://qeemahcar.com",
        },
        publisher: {
          "@id": "https://qeemahcar.com/#autodealer",
        },
        mainEntityOfPage:
          "https://qeemahcar.com/blog/tashleeh-alkhamrah-jeddah",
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
            name: "تشليح الخمرة جنوب جدة",
            item: "https://qeemahcar.com/blog/tashleeh-alkhamrah-jeddah",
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
            تشليح الخمرة جنوب جدة
          </span>
        </nav>
      </div>

      <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#131f33] via-[#0f172a] to-[#090e17] p-6 sm:p-10 lg:p-14 shadow-2xl">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#38bdf8] mb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#38bdf8]/10 border border-[#38bdf8]/30 px-3.5 py-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>دليل تشليح الخمرة — جنوب جدة</span>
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
            تشليح الخمرة جنوب جدة — نشتري سيارتك التالفة والمصدومة كاش
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300 max-w-4xl">
            إذا كانت سيارتك مركونة في الخمرة أو أحد أحياء جنوب جدة بسبب حادث،
            عطل كبير، أو وصولها لنهاية عمرها التشغيلي، يمكنك التخلص منها
            بطريقة منظمة بدل تركها تشغل الموقع وتحمل تكاليف التأخير. نوفر
            خدمة شراء السيارات المصدومة والتالفة والقديمة والسكراب والتشليح،
            ونرتب تقييمها والسحب والدفع والإسقاط من مكانها مباشرة. يمكنك إرسال
            صور الحالة عبر الواتساب للحصول على عرض واضح، من غير الدخول في
            تنقلات طويلة أو بحث منفرد داخل التشاليح.
            {" "}لمزيد من الخيارات، يمكنك الاطلاع على{" "}
            <Link
              href="/blog/tashleeh-south-jeddah"
              className="text-[#38bdf8] underline font-semibold"
            >
              تشليح جنوب جدة
            </Link>
            .
          </p>

          <div className="mt-8 space-y-8">
            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                وش السيارات اللي نشتريها؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                نستقبل الحالات التي يكون إصلاحها غير مناسب أو مكلفاً، ونقيّم
                قيمة السيارة حسب حالتها وما يمكن الاستفادة منه فيها. يشمل ذلك:
              </p>
              <ul className="mt-4 list-disc space-y-2 pr-6 text-sm sm:text-base leading-relaxed text-slate-300">
                <li>السيارات المصدومة من الأمام، الخلف، أو الجانب.</li>
                <li>السيارات التالفة كلياً أو المتضررة بمحرك أو قير معطل.</li>
                <li>سيارات التشليح والسكراب والخردة التي وصلت لنهاية عمرها.</li>
                <li>السيارات المتوقفة والقديمة والمحتاجة إلى نقل بالسطحة.</li>
              </ul>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                تختلف التفاصيل حسب الموديل ونوع الضرر وحالة القطع وسلامة أجزاء
                المحرك والقير والهيكل. لذلك لا نعتمد على وصف واحد فقط، بل نطلب
                صوراً واضحة ومعلومات عن الاستمارة والموقع قبل توضيح سعر مقترح.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                كيف تتم عملية البيع والسحب؟
              </h2>
              <ol className="mt-4 list-decimal space-y-4 pr-6 text-sm sm:text-base leading-relaxed text-slate-300">
                <li>
                  <strong className="text-white">
                    إرسال الصور والبيانات عبر واتساب:
                  </strong>{" "}
                  صوّر السيارة من الأمام والخلف والجانبين، وأرسل الموديل وسنة
                  الصنع وحالة المحرك والقير والمكان داخل الخمرة أو جنوب جدة.
                </li>
                <li>
                  <strong className="text-white">
                    التقييم السريع والتواصل:
                  </strong>{" "}
                  نراجع الصور والبيانات ونوضح المبلغ المقترح، مع ذكر أي قطع
                  ناقصة أو ضرر مؤثر في التثمين.
                </li>
                <li>
                  <strong className="text-white">الاتفاق على السعر والموعد:</strong>{" "}
                  إذا وافقت على العرض، نحدد وقت السحب وطريقة استلام المبلغ
                  ونراجع التفاصيل قبل وصول السطحة.
                </li>
                <li>
                  <strong className="text-white">
                    سحب السيارة والدفع كاش:
                  </strong>{" "}
                  تصل سطحة مجانية إلى موقعك، وتستلم المبلغ كاش عند الاتفاق
                  وبعد التأكد من بيانات التسليم.
                </li>
                <li>
                  <strong className="text-white">إنهاء الإجراءات النظامية:</strong>{" "}
                  عند الحاجة، تتم متابعة إجراءات إنهاء تسجيل المركبة واللوحات
                  وفق حالتها ومستنداتها، ويمكنك الاطلاع على{" "}
                  <Link
                    href="/isqat-markabat-jeddah"
                    className="text-[#38bdf8] underline font-semibold"
                  >
                    شراء سيارات مع إسقاط فوري بجدة
                  </Link>{" "}
                  لمعرفة الخطوات.
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                ليه الخمرة وجنوب جدة مناسبين لخدمة سحب أسرع؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                وجود الموقع بالقرب من الخمرة وجنوب جدة يساعدنا على ترتيب وصول
                السطحة وتحديد الموعد من واقع الموقع بدل الانتظار في ورشة بعيدة
                أو التنقل بين أكثر من تشليح. قرب المسافة لا يثبت أن السيارة
                وصلت إلينا، لكنه يختصر وقت الوصول ويحسن وضوح موعد الاستلام.
                نغطي الخمرة والمناطق القريبة فيها، ونوضح قبل الاتفاق ما إذا كان
                توافر السطحة متاحاً في الوقت المطلوب.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                إذا كنت تبحث عن تسعير واسع النطاق وخيارات أخرى للسيارات
                المصدومة والتالفة، يمكن مراجعة{" "}
                <Link
                  href="/tashleeh-jeddah"
                  className="text-[#38bdf8] underline font-semibold"
                >
                  تشليح جدة
                </Link>{" "}
                لمعرفة أنواع السيارات التي نشتريها وكيف تتم عملية التقييم
                والسحب والإسقاط.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                تجهيز بسيط قبل إرسال الصور
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                جهز الهوية والاستمارة إن كانت متوفرة، وأفرغ الأغراض الشخصية من
                المقاعد والصندوق والأبواب. صوّر الأمام والخلف والجانب ومكان الضرر
                أو العطل، وأرسل وصفاً صادقاً للأجزاء الناقصة. هذا يقلل عدد
                الأسئلة ويساعد على إعطائك عرضاً أقرب للحالة الفعلية قبل وصول
                المندوب.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                يمكن أن يختلف السعر بحسب حالة الموديل، القطع السليمة، اكتمال
                المحرك والقير، وحجم الضرر. لذلك من المهم ألا تؤجل أي تفاصيل
                مهمة، وأن تثبت المبلغ وموعد السحب والمكان ورسالة الدفع قبل
                تسليم السيارة.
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
                عندك سيارة تالفة في الخمرة؟
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                أرسل صور سيارتك وموقعها على واتساب 0508374454. نوفر التثمين،
                السحب بسطحة مجانية، والدفع كاش عند الاتفاق، مع خدمة إسقاط
                المركبة عند الحاجة.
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
