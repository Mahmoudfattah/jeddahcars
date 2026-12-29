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
    question: "هل التقييم عبر واتساب مجاني؟",
    answer:
      "نعم، يمكنك إرسال صور سيارتك وحالتها عبر واتساب على 0508374454 للحصول على تقييم مبدئي مجاني قبل الاتفاق.",
  },
  {
    question: "هل يمكن تثمين السيارة بدون معاينة؟",
    answer:
      "يمكن إعطاء سعر مبدئي بناءً على الصور والمعلومات الواضحة، ثم تثبيت السعر النهائي بعد معاينة حالتها الفعلية عند الاتفاق.",
  },
  {
    question: "هل تختلف قيمة السيارة إذا كانت الاستمارة منتهية؟",
    answer:
      "حالة الاستمارة قد تؤثر في الإجراءات النظامية، لكن التثمين الأساسي يعتمد على الموديل والحالة والقطع السليمة. عند شراء السيارة نتكفل بالإجراءات المرتبطة بالبيع والإسقاط.",
  },
  {
    question: "هل يشمل التقييم سحب السيارة وإسقاط اللوحات؟",
    answer:
      "التقييم يسبق البيع؛ وبعد الاتفاق نوفر سحبًا مجانيًا بسطحة والسداد كاش، وعند شراء السيارة نتولى إسقاطها وتسقيط اللوحات عبر أبشر عند البيع. لا نقدم خدمة إسقاط منفصلة.",
  },
];

export const metadata: Metadata = {
  title: {
    absolute:
      "كيف يتم تقييم سيارتك المصدومة في جدة؟ — تقييم فوري بالصور | 0508374454 | قيّمها كار",
  },
  description:
    "تعرف على طريقة تقييم السيارات المصدومة والتالفة في جدة: أرسل الصور عبر واتساب واحصل على تقييم فوري بأعلى سعر كاش مع سحب مجاني. اتصل 0508374454.",
  alternates: {
    canonical: "https://qeemahcar.com/blog/car-valuation-guide-jeddah",
  },
  openGraph: {
    title:
      "كيف يتم تقييم سيارتك المصدومة في جدة؟ — تقييم فوري بالصور | 0508374454 | قيّمها كار",
    description:
      "تعرف على طريقة تقييم السيارات المصدومة والتالفة في جدة: أرسل الصور عبر واتساب واحصل على تقييم فوري بأعلى سعر كاش مع سحب مجاني. اتصل 0508374454.",
    url: "https://qeemahcar.com/blog/car-valuation-guide-jeddah",
    siteName: "قيّمها كار لشراء السيارات المصدومة وإسقاط المركبات في جدة",
    locale: "ar_SA",
    type: "article",
  },
};

export default function CarValuationGuideJeddahArticle() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://qeemahcar.com/blog/car-valuation-guide-jeddah#article",
        headline: "كيف يتم تقييم سيارتك المصدومة في جدة؟",
        description:
          "دليل تقييم السيارات المصدومة والتالفة في جدة بالصور والبيع والسحب والدفع والإسقاط.",
        datePublished: "2026-12-27T10:00:00+03:00",
        dateModified: "2026-12-27T10:00:00+03:00",
        author: {
          "@type": "Organization",
          name: "قيّمها كار لشراء السيارات المصدومة وإسقاط المركبات في جدة",
          url: "https://qeemahcar.com",
        },
        publisher: {
          "@id": "https://qeemahcar.com/#autodealer",
        },
        mainEntityOfPage:
          "https://qeemahcar.com/blog/car-valuation-guide-jeddah",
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
            name: "تقييم السيارة المصدومة في جدة",
            item: "https://qeemahcar.com/blog/car-valuation-guide-jeddah",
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
            تقييم السيارة المصدومة في جدة
          </span>
        </nav>
      </div>

      <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#131f33] via-[#0f172a] to-[#090e17] p-6 sm:p-10 lg:p-14 shadow-2xl">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#38bdf8] mb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#38bdf8]/10 border border-[#38bdf8]/30 px-3.5 py-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>دليل التثمين السريع — جدة</span>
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
            كيف يتم تقييم سيارتك المصدومة في جدة؟
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300 max-w-4xl">
            عندما تتعرض السيارة لحادث أو تعطل كبير، يكون أول سؤال يهم المالك هو
            كم تساوي المركبة بحالتها الحالية. التقييم الجيد لا يعتمد على التخمين،
            ولا يُفترض أن يكون وزنه بقيمة حديد فقط؛ بل يقارن حالة الموديل والقطع
            السليمة والطلب عليها في سوق جدة. في قيّمها كار نستخدم الصور والمعلومات
            المرسلة عبر واتساب لإعطاء تقدير أولي، ثم نتأكد من السعر في المعاينة
            قبل إتمام الشراء والدفع كاش. الهدف هو توضيح السعر الممكن قبل التنقل
            والعمل بسرعة ومن دون التزام الإصلاح أو الانتظار في التشليح.
          </p>

          <div className="mt-8 space-y-8">
            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                العوامل التي تحدد سعر سيارتك
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                يحدد العرض بحسب مجموعة عوامل مترابطة؛ لا يعتمد تثمين السيارة على
                صورة واحدة أو اسم الموديل فقط. أهم العناصر التي نراجعها:
              </p>
              <ul className="mt-4 list-disc space-y-2 pr-6 text-sm sm:text-base leading-relaxed text-slate-300">
                <li>
                  <strong className="text-white">الموديل والسنة والفئة:</strong>{" "}
                  قد يختلف الطلب على القطع بحسب الماركة والموديل، خاصة إذا كانت
                  قطع الغيار شائعة ومتوفرة.
                </li>
                <li>
                  <strong className="text-white">حالة المحرك والقير:</strong>{" "}
                  نراجع هل تعمل المكينة والقير، وهل توجد أعطال داخلية أو ضرر مباشر
                  يؤثر في إمكانية الاستفادة منهما.
                </li>
                <li>
                  <strong className="text-white">حجم الضرر ومكانه:</strong>{" "}
                  الصدمة الأمامية أو الخلفية أو الجانبية تختلف من جهة التأثير،
                  ونفحص الضرر في الهيكل والشاصي والأبواب والزجاج والأجزاء الداخلية.
                </li>
                <li>
                  <strong className="text-white">قطع الغيار المطلوبة:</strong>{" "}
                  تستفيدنا القطع السليمة القابلة للاستخدام، ويؤثر توفرها وحالتها
                  وإكمالها في القيمة المقترحة.
                </li>
                <li>
                  <strong className="text-white">حالة الاستمارة والمستندات:</strong>{" "}
                  نوضح الحالة النظامية والبيانات المطلوبة للإجراءات، سواء كانت
                  الاستمارة سارية أو منتهية.
                </li>
              </ul>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                يؤثر اكتمال السيارة ووجود اللوحات والبطارية والإطارات ومفتاح السيارة
                أيضًا في الوصف العام، لكن لا يعاد تشكيل السعر على عامل واحد فقط.
                لذلك تكون الصور الصحيحة ووصف العطل مهمين جدًا للحصول على نتيجة أقرب
                للحقيقة.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                كيف تحصل على تقييم فوري بالصور عبر واتساب؟
              </h2>
              <ol className="mt-4 list-decimal space-y-4 pr-6 text-sm sm:text-base leading-relaxed text-slate-300">
                <li>
                  أرسل موديل السيارة وسنة الصنع، وحالة الاستمارة، وموقعها في جدة.
                  اذكر إن كانت لا تعمل أو فيها عطل مكينة أو قير أو حادث واضح.
                </li>
                <li>
                  أرسل صورة واضحة للواجهة الأمامية، وصورة للخلف، وصورتين للجانبين،
                  مع صورة مقربة لكل ضرر أو عطل في المحرك أو القير.
                </li>
                <li>
                  إن كان يوجد أجزاء ناقصة، مثل البودي أو البريك أو الإطارات أو
                  القطع الداخلية، وضّح ذلك بصراحة في الرسالة.
                </li>
                <li>
                  نراجع الصور ونوضح لك المبلغ المبدئي أو نطلب تفاصيل إضافية
                  مختصرة؛ ثم نحدد موعد المعاينة أو الاتفاق إذا كان العرض مناسبًا.
                </li>
              </ol>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                الإضاءة الجيدة وتقريب الكاميرا من مكان الصدمة أو العطل تساعد على
                تقدير أوضح. تجنب استخدام صور قديمة لا تعكس الحالة الحالية، ولا تنقل
                معلومات مضللة عن قطع ناقصة أو ضرر كبير؛ فالشفافية تختصر وقت المعاينة
                وتسهل تثبيت السعر.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                من التقييم إلى البيع في نفس اليوم
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                بعد موافقتك على التقييم المبدئي، يتم الاتفاق على السعر والوقت،
                ثم تظهر المعاينة النهائية حسب حالة السيارة والمكان. إذا تطابق
                الوصف والحقائق، تستلم كامل المبلغ كاش عند الاتفاق، وتصل السطحة
                لسحب السيارة مجانًا من موقعك داخل جدة.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                عند شراء السيارة منك يمكننا متابعة شراء السيارة وإسقاطها وتسقيط
                اللوحات عبر أبشر بحسب المستندات وحالة الاستمارة. الإسقاط يتم عند
                شراء السيارة، ولا نقدم خدمة إسقاط منفصلة دون إتمام البيع.
                للمزيد عن خطوات العملية، يمكنك الاطلاع على{" "}
                <Link
                  href="/tashleeh-jeddah"
                  className="text-[#38bdf8] underline font-semibold"
                >
                  تشليح جدة
                </Link>{" "}
                أو{" "}
                <Link
                  href="/damaged-cars-jeddah"
                  className="text-[#38bdf8] underline font-semibold"
                >
                  شراء سيارات متعطلة
                </Link>
                {" "}أو اطّلع على{" "}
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
                عندك سيارة مصدومة في جدة؟
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                أرسل صور السيارة والموديل والحالة عبر واتساب 0508374454.
                نوفر تقييمًا سريعًا، وسحبًا مجانيًا، ودفع كاش عند الاتفاق،
                مع شراء وإسقاط اللوحات عند البيع.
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
