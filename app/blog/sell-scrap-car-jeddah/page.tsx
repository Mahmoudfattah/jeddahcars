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
    question: "سيارتي سكراب وما فيها لوحات، تشترونها؟",
    answer:
      "نعم، نشتري السيارات السكراب في جدة بمختلف حالاتها — راسلنا واتساب على 0508374454 بصور السيارة وهنوضح لك المطلوب حسب حالتها.",
  },
  {
    question: "هل قيمة السكراب بتتحدد بالوزن بس؟",
    answer:
      "لا، الوزن عامل واحد؛ قيمة القطع الصالحة والماركة والموديل وحالة المحرك والقير بتدخل في التقييم كمان.",
  },
  {
    question: "مين يتولى إسقاط السيارة السكراب من سجلي؟",
    answer:
      "بعد الشراء نتولى إنهاء إجراءات الإسقاط عبر أبشر حتى تخرج السيارة من سجلك المروري رسميًا.",
  },
  {
    question: "تشترون سكراب من كل أحياء جدة؟",
    answer:
      "نعم، نشتري ونسحب السيارات السكراب بسطحة مجانية من جميع أحياء جدة.",
  },
  {
    question: "هل السحب من موقعي مجاني؟",
    answer:
      "نعم، السحب بسطحة مجانية من موقعك داخل جدة، والدفع كاش عند الاتفاق.",
  },
];

export const metadata: Metadata = {
  title: "بيع سيارتك السكراب في جدة — أعلى سعر كاش وسحب مجاني من موقعك | 0508374454",
  description:
    "سيارتك وصلت لنهاية عمرها؟ نشتري السيارات السكراب والخردة في جدة بأعلى سعر كاش، مع سطحة مجانية من موقعك وإنهاء إجراءات الإسقاط. أرسل صور سيارتك واتساب: 0508374454",
  alternates: {
    canonical: "https://qeemahcar.com/blog/sell-scrap-car-jeddah",
  },
  openGraph: {
    title:
      "بيع سيارتك السكراب في جدة — أعلى سعر كاش وسحب مجاني من موقعك | 0508374454",
    description:
      "سيارتك وصلت لنهاية عمرها؟ نشتري السيارات السكراب والخردة في جدة بأعلى سعر كاش، مع سطحة مجانية من موقعك وإنهاء إجراءات الإسقاط. أرسل صور سيارتك واتساب: 0508374454",
    url: "https://qeemahcar.com/blog/sell-scrap-car-jeddah",
    siteName: "قيّمها كار لشراء السيارات المصدومة وإسقاط المركبات في جدة",
    locale: "ar_SA",
    type: "article",
  },
};

export default function SellScrapCarJeddahArticle() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://qeemahcar.com/blog/sell-scrap-car-jeddah#article",
        headline: "بيع سيارتك السكراب في جدة: أعلى سعر كاش وسحب مجاني",
        description:
          "دليل عملي لتقييم وبيع السيارة السكراب في جدة، وتجهيزها للسحب واستكمال إجراءات الإسقاط.",
        datePublished: "2026-12-07T10:00:00+03:00",
        dateModified: "2026-12-07T10:00:00+03:00",
        author: {
          "@type": "Organization",
          name: "قيّمها كار لشراء السيارات المصدومة وإسقاط المركبات في جدة",
          url: "https://qeemahcar.com",
        },
        publisher: {
          "@id": "https://qeemahcar.com/#autodealer",
        },
        mainEntityOfPage:
          "https://qeemahcar.com/blog/sell-scrap-car-jeddah",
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
            name: "بيع سيارتك السكراب في جدة",
            item: "https://qeemahcar.com/blog/sell-scrap-car-jeddah",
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
            بيع سيارتك السكراب في جدة
          </span>
        </nav>
      </div>

      <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#131f33] via-[#0f172a] to-[#090e17] p-6 sm:p-10 lg:p-14 shadow-2xl">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#38bdf8] mb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#38bdf8]/10 border border-[#38bdf8]/30 px-3.5 py-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>دليل بيع سيارات السكراب — جدة</span>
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
            بيع سيارتك السكراب في جدة: أعلى سعر كاش وسحب مجاني
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300 max-w-4xl">
            يحتفظ كثير من ملاك السيارات في جدة بمركبة وصلت إلى نهاية عمرها
            التشغيلي، فتظل تشغل مساحة في المنزل أو الموقف من دون فائدة واضحة.
            لكن السيارة التي لم تعد مناسبة للقيادة قد تظل ذات قيمة في قطعها
            وموادها. إذا كنت تبحث عن طريقة مناسبة لبيع{" "}
            <strong>سيارات سكراب بجدة</strong>، فمن المفيد أن تعرف ما الذي يجعل
            السيارة سكراب، وكيف يُقدّر سعرها، وما الخطوات التي تسبق نقلها من
            موقعك. يوضح لك هذا الدليل طريقة تجهيز السيارة وطلب تقييم واضح قبل
            الاتفاق، مع الاهتمام بالسحب وإجراءات الإسقاط.
          </p>

          <div className="mt-8 space-y-8">
            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                إمتى تعتبر السيارة سكراب؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                توصف السيارة بأنها سكراب عندما تصبح تكلفة إصلاحها أو إعادة
                تشغيلها أكبر من قيمتها المتوقعة بعد الإصلاح، أو عندما تكون
                أضرارها وحالتها العامة تجعل استخدامها غير عملي. لا يعتمد القرار
                على عمر السيارة وحده؛ فقد تكون مركبة قديمة لكن بعض أجزائها
                مطلوبة، وقد تكون سيارة أحدث لكن تكلفة إصلاح عطلها الجسيم لا
                تتناسب مع قيمتها. لذلك من الأفضل تقييم الحالة كاملة قبل اعتبار
                السيارة بلا قيمة أو تسليمها على أساس وزنها فقط.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                من العلامات التي قد تدل على أن البيع كسكراب خيار يستحق الدراسة:
              </p>
              <ul className="mt-3 list-disc space-y-2 pr-6 text-sm sm:text-base leading-relaxed text-slate-300">
                <li>
                  تقدير إصلاحات متعددة يتجاوز ما يمكن أن تحققه السيارة بعد
                  إصلاحها، خصوصاً إذا كانت تحتاج إلى أعمال ميكانيكية وهيكلية
                  معاً.
                </li>
                <li>
                  تلف كبير في المحرك أو ناقل الحركة يجعل السيارة غير قادرة على
                  الحركة، أو يتطلب استبدال أجزاء رئيسية بتكلفة مرتفعة.
                </li>
                <li>
                  أضرار حادث شديد أثرت في الهيكل أو أنظمة السيارة وأصبح إصلاحها
                  غير مجدٍ من الناحية الاقتصادية.
                </li>
                <li>
                  موديل قديم جداً أو مركبة ظلت متوقفة زمناً طويلاً، مع أعطال
                  وتلف متراكم يجعل إعادتها للطريق مكلفة.
                </li>
              </ul>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                هذه مؤشرات للمقارنة وليست حكماً نهائياً على كل سيارة. اطلب
                تقييماً يوضح حالة الأجزاء القابلة للاستفادة، ثم قارن العرض
                بتكاليف الإصلاح المحتملة وبما ستتحمله من نقل أو تخزين إذا
                احتفظت بها.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                إيه اللي بيحدد قيمة السيارة السكراب؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                لا يوجد سعر واحد ينطبق على جميع سيارات السكراب، ولا يمكن تحديد
                قيمة دقيقة من وصف مختصر أو من الوزن وحده. يتكوّن التقييم من
                مجموعة عوامل تختلف من مركبة لأخرى، ويُفترض أن يأخذ في الحسبان
                حالة السيارة وما يمكن الاستفادة منه بعد تسليمها. من المهم
                مشاركة معلومات دقيقة وصور واضحة حتى يكون العرض أقرب إلى الحالة
                الفعلية، وأن تسأل عن سبب اختلاف القيمة إذا تلقيت عروضاً متباينة.
              </p>
              <ul className="mt-4 list-disc space-y-2 pr-6 text-sm sm:text-base leading-relaxed text-slate-300">
                <li>
                  الماركة والموديل ومدى الطلب على قطع الغيار الخاصة بهما في
                  السوق؛ فالقطع المتوفرة أو المطلوبة قد تؤثر في تقدير السيارة.
                </li>
                <li>
                  سنة الصنع والفئة، ومدى توافق الأجزاء الموجودة مع احتياج
                  المشترين أو مراكز إعادة الاستخدام.
                </li>
                <li>
                  حالة المحرك والقير، وما إذا كانا يعملان أو يحتويان على أجزاء
                  يمكن الاستفادة منها، إضافة إلى طبيعة الأعطال المعروفة.
                </li>
                <li>
                  سلامة القطع القابلة للاستخدام مثل الأبواب والزجاج والمقاعد
                  والأنظمة الكهربائية، وحالة الهيكل بعد الحوادث أو الصدأ.
                </li>
                <li>
                  وزن السيارة والمواد التي تتكون منها، وهو عامل ضمن التقييم
                  وليس الطريقة الوحيدة لحساب السعر.
                </li>
                <li>
                  اكتمال المركبة وعدم فقدان أجزاء رئيسية؛ فغياب المحرك أو
                  القير أو مكونات مهمة قد يغيّر العرض مقارنة بسيارة مكتملة.
                </li>
              </ul>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                للحصول على تقدير مفيد، اذكر ما تعرفه عن الأعطال ولا تخفِ الأجزاء
                المفقودة أو أضرار الحوادث. اطلب توضيحاً لما يشمله السعر: هل
                التقييم للمركبة كاملة، أم للأجزاء القابلة للاستفادة، وهل يشمل
                السحب؟ الاتفاق الواضح يساعدك على مقارنة العروض دون الاعتماد على
                رقم غير مفسر أو وعد بسعر ثابت قبل معاينة المعلومات.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                خطوات بيع سيارتك السكراب في جدة
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                يمكن ترتيب البيع من موقعك بخطوات بسيطة، مع التأكد من تفاصيل
                السعر والسحب والإجراءات قبل تسليم المركبة:
              </p>
              <ol className="mt-4 list-decimal space-y-4 pr-6 text-sm sm:text-base leading-relaxed text-slate-300">
                <li>
                  <strong className="text-white">
                    أرسل صور السيارة وبياناتها عبر واتساب:
                  </strong>{" "}
                  صوّر المركبة من الأمام والخلف والجانبين، وأرسل نوعها وموديلها
                  وسنة صنعها وما تعرفه عن حالة المحرك والقير وأي أجزاء ناقصة.
                  أضف موقع السيارة داخل جدة حتى يمكن ترتيب السحب بحسب مكانها.
                </li>
                <li>
                  <strong className="text-white">
                    استلم التقييم وأعلى سعر مقترح:
                  </strong>{" "}
                  بعد مراجعة البيانات والصور، اطلب عرضاً يراعي حالة السيارة
                  والقطع القابلة للاستفادة. اسأل عن العناصر التي بُني عليها
                  التقييم، ولا تتردد في إرسال صور إضافية إذا كانت هناك تفاصيل
                  لم تظهر في الصور الأولى.
                </li>
                <li>
                  <strong className="text-white">
                    اتفق على السعر وموعد السحب:
                  </strong>{" "}
                  قبل تأكيد البيع، وضّح المبلغ النهائي وطريقة الدفع والوقت
                  المتوقع لوصول السطحة، وتأكد من عدم وجود تكاليف نقل غير
                  متفق عليها. احتفظ برسالة أو مستند يوضح ما اتفقت عليه.
                </li>
                <li>
                  <strong className="text-white">
                    اسحب السيارة بسطحة مجانية واستلم المبلغ:
                  </strong>{" "}
                  تُنقل المركبة من موقعك بسطحة مجانية داخل جدة، ويتم الدفع كاش
                  عند الاتفاق على البيع. أخرج أغراضك الشخصية قبل التحميل،
                  وتأكد من مطابقة المبلغ لما تم الاتفاق عليه.
                </li>
                <li>
                  <strong className="text-white">أنه إجراءات الإسقاط:</strong>{" "}
                  بعد الشراء، تابع مع الجهة المعنية استكمال الإجراء الرسمي
                  لإخراج السيارة من سجلك المروري. اقرأ{" "}
                  <Link
                    href="/blog/isqat-markabat-jeddah-steps"
                    className="text-[#38bdf8] underline font-semibold"
                  >
                    إسقاط المركبة
                  </Link>{" "}
                  خطوة بخطوة، واحتفظ بإثبات التسليم وإشعار إتمام الإسقاط.
                  لا تعتبر نقل السيارة وحده دليلاً على انتهاء الإجراء.
                </li>
              </ol>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                إذا كانت بيانات الملكية أو اللوحات غير مكتملة، اذكر ذلك من
                البداية حتى تتلقى التعليمات المناسبة لحالة مركبتك. الوضوح قبل
                الاتفاق يوفر وقتاً عند الاستلام ويجعل خطوات البيع والسحب
                والإسقاط أكثر ترتيباً.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                الفرق بين بيع السكراب والتشليح
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                يُستخدم وصف السكراب غالباً للسيارة التي انتهى عمرها الاقتصادي
                ويُنظر إلى قيمتها كمواد وأجزاء قابلة للاستفادة، بينما يشير
                التشليح إلى تفكيك المركبة واستخراج القطع الصالحة منها. عملياً،
                قد تتعامل المراكز نفسها مع الحالتين، وقد تتداخل قيمة المواد مع
                قيمة قطع الغيار بحسب حالة السيارة والطلب عليها. لذلك لا تجعل
                الاسم وحده يحدد قرارك؛ اسأل كيف تم احتساب العرض، وما الذي
                سيحدث للمركبة بعد استلامها.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                سواء اخترت بيعها كسكراب أو للتشليح، الأهم أن تحصل على تقييم
                مفهوم، وتتفق على المبلغ والسحب كتابةً أو برسالة واضحة، وتسلم
                السيارة إلى جهة مناسبة وتتابع الإجراء الرسمي. يمكنك التواصل
                مع{" "}
                <Link
                  href="/tashleeh-jeddah"
                  className="text-[#38bdf8] underline font-semibold"
                >
                  تشليح جدة
                </Link>{" "}
                للاستفسار عن شراء المركبات، ثم قارن تفاصيل الخدمة بدلاً من
                الاكتفاء بمسمى البيع أو تقدير يعتمد على الوزن فقط.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                قبل ما تبيع: 4 حاجات تجهزها
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                جهّز الأمور الأساسية قبل موعد السحب حتى تتأكد من بيانات
                المركبة وتسهّل استلامها:
              </p>
              <ul className="mt-4 list-disc space-y-2 pr-6 text-sm sm:text-base leading-relaxed text-slate-300">
                <li>
                  <strong className="text-white">استمارة السيارة:</strong>{" "}
                  جهّز رخصة السير أو صورة واضحة منها إن كانت متوفرة، وأخبر
                  الجهة مسبقاً إذا كانت غير موجودة أو منتهية.
                </li>
                <li>
                  <strong className="text-white">الهوية:</strong> تأكد من
                  توفر هوية المالك أو المستند الذي تطلبه الجهة للتحقق من
                  البيانات، واستفسر عن الإجراء إذا كنت مفوضاً.
                </li>
                <li>
                  <strong className="text-white">
                    أفرغ السيارة من الأغراض الشخصية:
                  </strong>{" "}
                  افحص المقصورة والصندوق وجيوب الأبواب، وأزل المتعلقات قبل
                  تسليم المركبة؛ فقد لا يسهل استعادتها بعد نقل السيارة.
                </li>
                <li>
                  <strong className="text-white">
                    التقط صوراً واضحة من كل الجهات:
                  </strong>{" "}
                  صوّر الأمام والخلف والجانبين والداخلية، وأضف صوراً للأضرار
                  أو الأجزاء الناقصة لتسهيل التقييم قبل وصول السطحة.
                </li>
              </ul>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                احتفظ بنسخة من الاتفاق وإثبات استلام المركبة وأي إشعار يتعلق
                بالإسقاط. لا ترسل معلومات الدخول إلى حساباتك أو رموز التحقق؛
                استخدمها بنفسك عبر القنوات الرسمية فقط إذا تطلب الإجراء ذلك.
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
                عندك سيارة سكراب في جدة؟
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                أرسل صور سيارتك عبر واتساب على 0508374454 للحصول على تقييم
                واضح وأعلى سعر كاش، مع سطحة مجانية من موقعك داخل جدة.
              </p>
              <Link
                href="/blog/makbas-industrial-city-jeddah"
                className="mt-3 inline-block text-sm font-bold text-[#38bdf8] underline"
              >
                شراء سيارات مكبس في المدينة الصناعية الثالثة
              </Link>
              <Link
                href="/damaged-cars-jeddah"
                className="mt-3 inline-block text-sm font-bold text-[#38bdf8] underline"
              >
                شراء سيارات مصدومة في جدة
              </Link>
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
