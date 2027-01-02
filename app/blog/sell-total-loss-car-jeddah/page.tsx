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

const PHONE_DISPLAY = "0508374454";
const PHONE_TEL = "+966508374454";
const WHATSAPP_TEXT =
  "السلام عليكم، عندي سيارة تالفة بالكامل وأرغب ببيعها. النوع والموديل: ... الحالة: ... المدينة: جدة [المصدر: /blog/sell-total-loss-car-jeddah]";
const WHATSAPP_URL = `https://wa.me/966508374454?text=${encodeURIComponent(WHATSAPP_TEXT)}`;

const FAQS = [
  {
    question: "هل تشترون السيارة إذا اعتبرها التأمين خسارة كلية؟",
    answer:
      "نعم، نقيّم السيارة ونشتريها حسب حالتها ووثائقها بعد التأكد من ملكيتها وإمكانية إتمام البيع نظاميًا. قرار شركة التأمين وتعويضها منفصل عن عرض الشراء.",
  },
  {
    question: "كيف أعرف كم تساوي السيارة التالفة بالكامل؟",
    answer:
      "أرسل صور السيارة وموديلها وسنة الصنع ووصف الضرر وحالة المحرك والقير عبر واتساب. نعطيك سعرًا مقترحًا بناءً على القطع السليمة وحالة المركبة ثم نثبته بعد المعاينة.",
  },
  {
    question: "هل السحب من موقعي داخل جدة مجاني؟",
    answer:
      "نعم، عند الاتفاق على شراء السيارة نوفر سطحة مجانية من موقعها داخل جدة، ويتم الدفع كاش وفق السعر المتفق عليه.",
  },
  {
    question: "هل تشمل عملية الشراء إسقاط اللوحات؟",
    answer:
      "نعم، عند شراء السيارة منك نتابع إجراءات إسقاطها وتسقيط اللوحات عبر أبشر وفق المستندات المطلوبة. لا نقدم خدمة إسقاط منفصلة دون شراء السيارة.",
  },
];

export const metadata: Metadata = {
  title: {
    absolute:
      "بيع سيارة تالفة بالكامل بجدة — نشتريها كاش بأعلى سعر | 0508374454 | قيّمها كار",
  },
  description:
    "نشتري سيارات الخسارة الكلية والمركبات المكتوب عليها تالف في جدة كاش، مع تقييم فوري وسحب مجاني من موقعك. اتصل 0508374454.",
  alternates: {
    canonical: "https://qeemahcar.com/blog/sell-total-loss-car-jeddah",
  },
  openGraph: {
    title:
      "بيع سيارة تالفة بالكامل بجدة — نشتريها كاش بأعلى سعر | 0508374454 | قيّمها كار",
    description:
      "نشتري سيارات الخسارة الكلية والمركبات المكتوب عليها تالف في جدة كاش، مع تقييم فوري وسحب مجاني من موقعك. اتصل 0508374454.",
    url: "https://qeemahcar.com/blog/sell-total-loss-car-jeddah",
    siteName: "قيّمها كار لشراء السيارات المصدومة وإسقاط المركبات في جدة",
    locale: "ar_SA",
    type: "article",
  },
};

export default function SellTotalLossCarJeddahArticle() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://qeemahcar.com/blog/sell-total-loss-car-jeddah#article",
        headline: "بيع سيارة تالفة بالكامل في جدة كاش",
        description:
          "دليل بيع السيارة التالفة بالكامل في جدة، من تقييم الأضرار إلى الشراء والسحب وإجراءات اللوحات عند البيع.",
        datePublished: "2027-01-02T10:00:00+03:00",
        dateModified: "2027-01-02T10:00:00+03:00",
        author: {
          "@type": "Organization",
          name: "قيّمها كار لشراء السيارات المصدومة وإسقاط المركبات في جدة",
          url: "https://qeemahcar.com",
        },
        publisher: {
          "@id": "https://qeemahcar.com/#autodealer",
        },
        mainEntityOfPage:
          "https://qeemahcar.com/blog/sell-total-loss-car-jeddah",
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
            name: "بيع سيارة تالفة بالكامل في جدة",
            item: "https://qeemahcar.com/blog/sell-total-loss-car-jeddah",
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
            بيع سيارة تالفة بالكامل
          </span>
        </nav>
      </div>

      <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#131f33] via-[#0f172a] to-[#090e17] p-6 sm:p-10 lg:p-14 shadow-2xl">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#38bdf8] mb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#38bdf8]/10 border border-[#38bdf8]/30 px-3.5 py-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>دليل بيع السيارة التالفة بالكامل</span>
            </span>
            <span className="inline-flex items-center gap-1 text-slate-400 font-medium">
              <Calendar className="w-3.5 h-3.5" />
              <span>يناير 2027</span>
            </span>
            <span className="inline-flex items-center gap-1 text-slate-400 font-medium">
              <Clock className="w-3.5 h-3.5" />
              <span>وقت القراءة: 5 دقائق</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.3] text-white max-w-4xl">
            بيع سيارة تالفة بالكامل في جدة كاش
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300 max-w-4xl">
            إذا تعرضت سيارتك لحادث قوي أو أصبحت غير صالحة للاستخدام، قد يكون
            إصلاحها مكلفًا مقارنة بقيمتها أو غير مناسب لحالتها. لا يعني وصفها
            بأنها خسارة كلية أنها بلا قيمة؛ فقد تبقى فيها أجزاء سليمة أو قابلة
            للاستفادة. في جدة نقيّم السيارة حسب بياناتها وأضرارها الفعلية، ونقدم
            عرض شراء كاش مع سحب مجاني عند الاتفاق. أرسل صور السيارة عبر واتساب
            0508374454، واذكر الموديل ومكان الضرر وحالة المحرك والقير، لتعرف
            الخطوات المتاحة قبل المعاينة والتسليم.
          </p>

          <div className="mt-8 space-y-8">
            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                ما المقصود بالسيارة التالفة بالكامل؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                تُوصف السيارة بأنها تالفة بالكامل عندما تكون الأضرار واسعة أو
                تكون تكلفة الإصلاح المتوقعة مرتفعة مقارنة بقيمتها، أو عندما لا
                تكون آمنة أو عملية للعودة إلى الاستخدام المعتاد. قد ينتج ذلك عن
                اصطدام قوي، أو ضرر في الهيكل والشاصي، أو احتراق، أو تلف في المحرك
                والقير إلى جانب أضرار أخرى. تحديد الوصف النهائي يعتمد على فحص
                المركبة وتقرير الجهة المختصة عند وجوده، وليس على صورة منفردة.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                وحتى إن كانت السيارة لا تتحرك، أو بها أجزاء مفقودة، يمكن إرسال
                تفاصيلها للنظر في شرائها. التثمين يراعي ما بقي من قطع قابلة
                للاستخدام، وحالة السيارة، وموديلها، ومدى اكتمالها؛ لذلك لا
                تُحتسب قيمتها كحديد فقط في كل الحالات.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                حالات الخسارة الكلية وقرار التأمين
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                قد تصدر شركة التأمين أو جهة الفحص وصفًا مثل خسارة كلية أو غير
                اقتصادية الإصلاح وفق تقييمها وشروط الوثيقة. هذا القرار يتعلق
                بتقدير الأضرار والتغطية التأمينية، ولا يحدد وحده مبلغ شراء
                المركبة من قبلنا. إذا كانت السيارة مرتبطة بمطالبة تأمينية أو
                إجراءات قائمة، تحقق أولًا من ملكيتها ومن صلاحيتك لإتمام البيع،
                واتبع توجيه شركة التأمين أو الجهة المعنية قبل نقلها.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                عند طلب التقييم، أخبرنا إذا كان لديك تقرير تقدير أو صور من
                الحادث أو مستند يصف الضرر. تساعد هذه المعلومات في فهم الحالة،
                لكن السعر المقترح يظل مرتبطًا بحالة السيارة نفسها وبالمعاينة
                والوثائق المتاحة.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                كيف نحدد سعر السيارة التالفة؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                لا يوجد سعر واحد ينطبق على جميع السيارات التالفة بالكامل.
                نراجع الماركة والموديل وسنة الصنع، وحالة المحرك والقير، ومكان
                الضرر وحجمه، والقطع الصالحة، وما إذا كانت السيارة مكتملة أو
                تنقصها أجزاء أساسية. كما تساعدنا معلومات الاستمارة والوثائق على
                معرفة ما يلزم لإتمام الشراء والإجراءات النظامية.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                أرسل صورًا حديثة وواضحة بدل الاعتماد على وصف عام مثل «مصدومة
                بالكامل». بعد مراجعتها نوضح لك عرضًا أوليًا، ثم يتم تثبيت
                السعر بعد معاينة الحالة الفعلية والاتفاق على التسليم.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                خطوات بيع السيارة التالفة بالكامل
              </h2>
              <ol className="mt-4 list-decimal space-y-4 pr-6 text-sm sm:text-base leading-relaxed text-slate-300">
                <li>
                  <strong className="text-white">أرسل صور السيارة:</strong>{" "}
                  صوّر الجهات الأربع، ومكان الصدمة أو الحريق، والمقصورة وأي
                  أجزاء متضررة أو ناقصة. أرفق الموديل والسنة وموقعها في جدة.
                </li>
                <li>
                  <strong className="text-white">استلم العرض المقترح:</strong>{" "}
                  نراجع الصور وبيانات السيارة ونوضح السعر المتوقع، وأي معلومة
                  إضافية نحتاجها قبل المعاينة.
                </li>
                <li>
                  <strong className="text-white">المعاينة والاتفاق:</strong>{" "}
                  نحدد موعدًا مناسبًا لمراجعة الحالة، ثم نثبت قيمة الشراء إذا
                  تطابقت المعلومات مع السيارة.
                </li>
                <li>
                  <strong className="text-white">الدفع كاش والسحب المجاني:</strong>{" "}
                  عند إتمام الاتفاق تستلم المبلغ كاش، ونرتب سطحة مجانية لسحب
                  السيارة من موقعك.
                </li>
                <li>
                  <strong className="text-white">
                    شراء مع إسقاط اللوحات عند البيع:
                  </strong>{" "}
                  بعد شراء السيارة منك، نتابع إجراءات إسقاط المركبة وتسقيط
                  اللوحات عبر أبشر وفق المستندات المطلوبة. لا نقدم إسقاطًا
                  منفصلًا دون شراء السيارة.
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                خدمة السحب في أحياء جدة
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                ننسق استلام السيارة التالفة من أنحاء جدة، ومنها الحمدانية،
                بريمان، الخمرة، المحجر، غليل، الوزيرية، القريات، أبحر، والصفا.
                اذكر موقع المركبة بدقة عند إرسال الصور، خصوصًا إذا كانت داخل
                ورشة أو موقف مغلق أو في مكان يصعب وصول السطحة إليه. نؤكد الموعد
                وتفاصيل الوصول قبل التحرك، ويكون السحب مجانيًا عند إتمام البيع.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                اقرأ أيضًا{" "}
                <Link
                  href="/damaged-cars-jeddah"
                  className="text-[#38bdf8] underline font-semibold"
                >
                  شراء السيارات المتعطلة والمصدومة في جدة
                </Link>{" "}
                للتعرف على الحالات التي نشتريها، أو راجع دليل{" "}
                <Link
                  href="/blog/sell-damaged-car-steps-jeddah"
                  className="text-[#38bdf8] underline font-semibold"
                >
                  بيع سيارة مصدومة خطوة بخطوة
                </Link>{" "}
                لمعرفة ما تتوقعه من الصور حتى السحب والدفع.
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
                سيارتك تالفة بالكامل؟
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                أرسل صور سيارتك وموديلها وموقعها عبر واتساب 0508374454. نقيّم
                حالتها ونقدم عرض شراء كاش مع سحب مجاني، وشراء مع إسقاط اللوحات
                عند البيع.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-500"
              >
                <MessageCircle className="w-4 h-4" />
                <span>تواصل عبر واتساب</span>
              </a>
              <a
                href={`tel:${PHONE_TEL}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#38bdf8] px-6 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-sky-300"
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
