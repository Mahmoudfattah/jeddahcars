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
    question: "هل تشترون السيارة المكبس إذا لم تعد تعمل؟",
    answer:
      "نعم، نشتري السيارات المتوقفة أو منتهية العمر في أي حالة تقريباً ونرتب سحبها بسطحة مجانية من موقعها.",
  },
  {
    question: "هل تشترون السيارة المكبس بدون استمارة؟",
    answer:
      "نراجع حالة الاستمارة والمستندات والسيارة أولاً، والإسقاط يتم نظامياً عبر أبشر حسب بياناتها وحالةها الرسمية.",
  },
  {
    question: "هل يتم التقييم بالوزن فقط؟",
    answer:
      "لا، الوزن أحد عوامل التقييم، لكن الماركة والموديل وحالة المحرك والقير والقطع الصالحة تدخل أيضاً في تحديد السعر.",
  },
  {
    question: "هل السحب من المدينة الصناعية الثالثة مجاني؟",
    answer:
      "نعم، السحب بسطحة مجانية من موقعك في المدينة الصناعية الثالثة وما حولها، والدفع كاش عند الاتفاق.",
  },
];

export const metadata: Metadata = {
  title: {
    absolute:
      "شراء سيارات مكبس وتشليح في المدينة الصناعية الثالثة بجدة — إسقاط فوري وسحب مجاني | 0508374454 | قيّمها كار",
  },
  description:
    "نشتري سيارات المكبس والتشليح في المدينة الصناعية الثالثة بجدة بأعلى سعر كاش، مع سحب مجاني من موقعك وإسقاط فوري عبر أبشر. اتصل أو واتساب 0508374454.",
  alternates: {
    canonical:
      "https://qeemahcar.com/blog/makbas-industrial-city-jeddah",
  },
  openGraph: {
    title:
      "شراء سيارات مكبس وتشليح في المدينة الصناعية الثالثة بجدة — إسقاط فوري وسحب مجاني | 0508374454 | قيّمها كار",
    description:
      "نشتري سيارات المكبس والتشليح في المدينة الصناعية الثالثة بجدة بأعلى سعر كاش، مع سحب مجاني من موقعك وإسقاط فوري عبر أبشر. اتصل أو واتساب 0508374454.",
    url: "https://qeemahcar.com/blog/makbas-industrial-city-jeddah",
    siteName: "قيّمها كار لشراء السيارات المصدومة وإسقاط المركبات في جدة",
    locale: "ar_SA",
    type: "article",
  },
};

export default function MakbasIndustrialCityJeddahArticle() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id":
          "https://qeemahcar.com/blog/makbas-industrial-city-jeddah#article",
        headline:
          "شراء سيارات مكبس وتشليح في المدينة الصناعية الثالثة بجدة",
        description:
          "دليل شراء سيارات المكبس والتشليح في المدينة الصناعية الثالثة بجدة والتثمين والسحب والإسقاط.",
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
          "https://qeemahcar.com/blog/makbas-industrial-city-jeddah",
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
            name: "شراء سيارات مكبس وتشليح في المدينة الصناعية الثالثة",
            item: "https://qeemahcar.com/blog/makbas-industrial-city-jeddah",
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
            سيارات المكبس في المدينة الصناعية الثالثة
          </span>
        </nav>
      </div>

      <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#131f33] via-[#0f172a] to-[#090e17] p-6 sm:p-10 lg:p-14 shadow-2xl">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#38bdf8] mb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#38bdf8]/10 border border-[#38bdf8]/30 px-3.5 py-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>دليل السيارات المكبس — جدة</span>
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
            شراء سيارات مكبس وتشليح في المدينة الصناعية الثالثة بجدة
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300 max-w-4xl">
            السيارة المكبس هي مركبة وصلت إلى نهاية عمرها التشغيلي، أو أصبحت
            تالفة إلى درجة تجعل استعادتها للسير غير عملية، فتصل إلى مرحلة يتم
            فيها الاستفادة من قطعها أو موادها ثم تجهيزها للكبس وإعادة التدوير.
            في المدينة الصناعية الثالثة بجدة، قد تتوقف بعض هذه السيارات داخل
            المنشآت أو الورش أو المواقف، ويبحث مالكها عن طريقة تخلص واضحة.
            نشتري السيارات المكبس والتشليح ونرتب التثمين والسحب والدفع والإسقاط
            مع الاستفسار عن مستندات الحالة قبل التسليم.
          </p>

          <div className="mt-8 space-y-8">
            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                ما المقصود بسيارة مكبس؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                يشير الوصف إلى السيارة التي لا تنتظر إصلاحاً وقيادة مستمرة،
                ويكون مسارها في التشليح أو إعادة الاستخدام أو الكبس والتدوير.
                قد تكون مركبة قديمة، أو مصدومة بشدة، أو فيها عطل مكينة أو قير
                مكلف، أو لم تتحرك منذ فترة طويلة وتحتاج إلى سطحة لنقلها.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                وجود أجزاء سليمة لا يلغي تصنيفها كمكبس، وقد ترفع قيمة التثمين
                قبل الكبس. لذلك نستعرض حالتها لاكتشاف القطع القابلة للاستفادة
                من الهيكل والمقاعد والزجاج والأنظمة الكهربائية والمحرك والقير،
                ونفرق بين مجرد وزن الحديد وبين قيمة السيارة الكاملة.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                كيف نحدد سعر سيارة المكبس؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                السعر لا يعتمد على الوزن وحده، ولا يوجد مبلغ ثابت ينطبق على كل
                مركبة. التثمين يعتمد على الماركة والموديل وسنة الصنع والطلب على
                قطعها، وحالة الهيكل والحوادث والصدأ، وسلامة المحرك والقير،
                ووجود قطع قابلة للاستخدام. كما يدخل وزن المعدن والعناصر القابلة
                لإعادة التدوير في المعادلة، خاصة عند اكتمال المركبة.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                قبل الاتفاق، اذكر ما إذا كان المحرك أو القير مفصولاً، وما إن
                كانت الأبواب أو الزجاج أو المقاعد ناقصة، وأرسل صوراً للأجزاء
                المهمة. هذا يوضح كيف تم احتساب العرض ويقلل اختلاف السعر عند
                المعاينة أو السحب. ولا ينبغي الافتراض أن المركبة بلا قيمة لمجرد
                توقفها عن العمل.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                خطوات البيع والسحب من موقعك
              </h2>
              <ol className="mt-4 list-decimal space-y-4 pr-6 text-sm sm:text-base leading-relaxed text-slate-300">
                <li>
                  <strong className="text-white">
                    أرسل الصور والبيانات عبر واتساب:
                  </strong>{" "}
                  صوّر السيارة من الأمام والخلف والجانبين، وأرسل الموديل وسنة
                  الصنع وحالة المحرك والقير وأي أجزاء ناقصة وموقعها في المدينة
                  الصناعية الثالثة وما حولها.
                </li>
                <li>
                  <strong className="text-white">احصل على تثمين مقترح:</strong>{" "}
                  نراجع الصور والحالة ونوضح لك عرضاً يناسب المركبة والقطع
                  المتوفرة فيها، ويمكن طلب صور إضافية عند وجود نقطة غير واضحة.
                </li>
                <li>
                  <strong className="text-white">
                    اتفق على السعر والموعد:
                  </strong>{" "}
                  بعد قبول العرض، نحدد موعد السحب ونؤكد المبلغ وطريقة الدفع
                  لتجنب أي اختلاف عند الوصول.
                </li>
                <li>
                  <strong className="text-white">
                    اسحبها بسطحة مجانية واستلم الكاش:
                  </strong>{" "}
                  تصل السطحة إلى موقعك في الصناعية الثالثة أو المناطق القريبة،
                  ويُسدد المبلغ كاش عند الاتفاق والتسليم.
                </li>
                <li>
                  <strong className="text-white">
                    أكمل الإسقاط النظامي عند الحاجة:
                  </strong>{" "}
                  تتم إجراءات إخراج السيارة واللوحات من سجلك وفق حالتها
                  ومستنداتها. راجع{" "}
                  <Link
                    href="/isqat-markabat-jeddah"
                    className="text-[#38bdf8] underline font-semibold"
                  >
                    تسقيط اللوحات مجانًا
                  </Link>{" "}
                  لمعرفة طريقة متابعة الإجراء عبر أبشر.
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                السحب داخل الصناعية الثالثة وما حولها
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                نرتب سحب سيارة المكبس بسطحة مجانية من موقعها في المدينة
                الصناعية الثالثة أو من مواقع قريبة، ويُفضل تحديد نقطة الوصول
                بوضوح ورقم مالك الموقع أو المسؤول. إذا كانت المركبة داخل منشأة،
                جهز تصريح الدخول إن كان مطلوباً واسم الشخص المتوقع تسليمه
                للمندوب واللوحات إن كانت متوفرة.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                للمزيد عن خيارات بيع السيارات القديمة والتالفة والتشليح، اطلع
                على{" "}
                <Link
                  href="/blog/sell-scrap-car-jeddah"
                  className="text-[#38bdf8] underline font-semibold"
                >
                  بيع سيارتك السكراب في جدة
                </Link>
                . هناك شرح أوضح للفرق بين التثمين والسحب والإسقاط، وما يلزم
                تجهيز السيارة قبل تسليمها.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                تجهيزات بسيطة قبل السحب
              </h2>
              <ul className="mt-4 list-disc space-y-2 pr-6 text-sm sm:text-base leading-relaxed text-slate-300">
                <li>جهز الهوية أو الإقامة وأي مستند ملكية متوفر.</li>
                <li>افحص الاستمارة وحدد حالة اللوحات والملكية قبل الاتفاق.</li>
                <li>أخرج الأغراض الشخصية من المقصورة والصندوق وجيوب الأبواب.</li>
                <li>أرسل صوراً واضحة من الجهات الأربع ومن الضرر أو العطل.</li>
              </ul>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                لو كانت الاستمارة منتهية أو السيارة بلا لوحات، أخبرنا بذلك قبل
                الموعد. سنوضح المستندات والإجراء المناسب لحالة المركبة، ولن
                يكتمل المسار دون متابعة بياناتها والإسقاط النظامي عبر أبشر عند
                الحاجة.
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
                عندك سيارة مكبس في المدينة الصناعية الثالثة؟
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                أرسل صور سيارتك وموقعها على واتساب 0508374454 للتثمين والسحب
                المجاني والدفع كاش عند الاتفاق.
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
