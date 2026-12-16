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
    question: "هل يمكن شراء مركبة عليها مخالفات وإسقاطها؟",
    answer:
      "لا، لازم تسديد المخالفات والرسوم المستحقة أولاً، وبعدها نشتري السيارة ونكمل الإسقاط عبر أبشر بشكل طبيعي.",
  },
  {
    question: "كم تستغرق عملية شراء المركبة وإسقاطها في جدة؟",
    answer:
      "بعد الاتفاق وتسليم السيارة والمستندات كاملة، تُستكمل إجراءات شراء وإسقاط المركبة عبر أبشر في نفس اليوم غالباً، ويصلك إشعار بالإتمام.",
  },
  {
    question: "هل لازم أسلّم اللوحات عند شراء وإسقاط السيارة؟",
    answer:
      "نعم، تسليم اللوحات جزء أساسي عند إتمام شراء وإسقاط السيارة، ولا يكتمل إخلاء سجلك المروري بدونها.",
  },
  {
    question: "سيارتي متعطلة وما تتحرك، هل تشترونها وتنهون إسقاطها؟",
    answer:
      "نعم، عند شراء سيارتك المتعطلة نوفر السحب من موقعك داخل جدة ونتابع إجراءات الإسقاط واللوحات — راسلنا واتساب على 0508374454 بصور السيارة وموقعها.",
  },
];

export const metadata: Metadata = {
  title: {
    absolute:
      "شراء سيارة ثم إسقاطها عبر أبشر في جدة — دليل خطوات الشراء والإسقاط | 0508374454 | قيّمها كار",
  },
  description:
    "دليل عملي لشراء سيارتك التالفة أو القديمة أولاً ثم إتمام إسقاطها ولوحاتها عبر أبشر في جدة: الشروط والمستندات والسحب والدفع وإخلاء المسؤولية. واتساب: 0508374454",
  alternates: {
    canonical: "https://qeemahcar.com/blog/isqat-markabat-jeddah-steps",
  },
  openGraph: {
    title:
      "شراء سيارة ثم إسقاطها عبر أبشر في جدة — دليل خطوات الشراء والإسقاط | 0508374454 | قيّمها كار",
    description:
      "دليل عملي لشراء سيارتك التالفة أو القديمة أولاً ثم إتمام إسقاطها ولوحاتها عبر أبشر في جدة: الشروط والمستندات والسحب والدفع وإخلاء المسؤولية. واتساب: 0508374454",
    url: "https://qeemahcar.com/blog/isqat-markabat-jeddah-steps",
    siteName: "قيّمها كار لشراء السيارات المصدومة وإسقاط المركبات في جدة",
    locale: "ar_SA",
    type: "article",
  },
};

export default function IsqatMarkabatJeddahStepsArticle() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id":
          "https://qeemahcar.com/blog/isqat-markabat-jeddah-steps#article",
        headline: "شراء سيارتك أولاً ثم إسقاطها عبر أبشر في جدة",
        description: metadata.description,
        datePublished: "2026-12-05T10:00:00+03:00",
        dateModified: "2026-12-05T10:00:00+03:00",
        author: {
          "@type": "Organization",
          name: "قيّمها كار لشراء السيارات المصدومة وإسقاط المركبات في جدة",
          url: "https://qeemahcar.com",
        },
        publisher: {
          "@id": "https://qeemahcar.com/#autodealer",
        },
        mainEntityOfPage:
          "https://qeemahcar.com/blog/isqat-markabat-jeddah-steps",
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
            name: "شراء سيارتك أولاً ثم إسقاطها عبر أبشر في جدة",
            item: "https://qeemahcar.com/blog/isqat-markabat-jeddah-steps",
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
            شراء سيارتك أولاً ثم إسقاطها عبر أبشر
          </span>
        </nav>
      </div>

      <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#131f33] via-[#0f172a] to-[#090e17] p-6 sm:p-10 lg:p-14 shadow-2xl">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#38bdf8] mb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#38bdf8]/10 border border-[#38bdf8]/30 px-3.5 py-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>دليل إسقاط المركبات — جدة</span>
            </span>
            <span className="inline-flex items-center gap-1 text-slate-400 font-medium">
              <Calendar className="w-3.5 h-3.5" />
              <span>ديسمبر 2026</span>
            </span>
            <span className="inline-flex items-center gap-1 text-slate-400 font-medium">
              <Clock className="w-3.5 h-3.5" />
              <span>وقت القراءة: 6 دقائق</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.3] text-white max-w-4xl">
            شراء سيارتك أولاً ثم إسقاطها عبر أبشر في جدة
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300 max-w-4xl">
            إذا كانت لديك سيارة قديمة أو متضررة في جدة ولم تعد مناسبة للاستخدام،
            نشتريها أولاً، ثم ننهي الإسقاط بالطريقة النظامية عبر أبشر بدلاً من
            تركها مرتبطة بسجلك المروري. يبحث كثير من الملاك عن{" "}
            <Link
              href="/isqat-markabat-jeddah"
              className="text-[#38bdf8] underline font-semibold"
            >
              شراء سيارات مع إسقاط فوري بجدة
            </Link>{" "}
            لمعرفة طريقة البيع وتسليم السيارة وإكمال الإسقاط عبر أبشر. يشرح هذا الدليل
            الخطوات العملية، والمستندات التي يُستحسن تجهيزها، وما يتعلق بلوحات
            المركبة وإخلاء المسؤولية، مع التنبيه إلى مراجعة متطلبات الجهة
            المختصة إذا اختلفت حالة المركبة. ملحوظة: لا نقدم خدمة إسقاط منفصلة —
            الإسقاط يتم عند شراء السيارة منك، فتخرج من عندنا بالكاش ولوحاتك مسقطة
            نظاميًا.
          </p>

          <div className="mt-8 space-y-8">
            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                ما معنى إسقاط المركبة؟ ومتى تحتاجه؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                إسقاط المركبة هو إنهاء ارتباطها بسجل مالكها المروري بعد تسليمها
                واستكمال الإجراء الرسمي. تحتاج إلى الاستفسار عنه عندما تكون
                السيارة متضررة كلياً، أو تعطلت ولم تعد صالحة للاستخدام، أو
                وصلت إلى نهاية عمرها التشغيلي وتريد تسليمها للتشليح. ترك المركبة
                مسجلة باسمك بعد التخلي عنها قد يبقي مسؤولية متابعتها عليك؛ لذلك
                من الأفضل إكمال الخطوات الرسمية والاحتفاظ بما يثبت التسليم
                وإتمام الإسقاط. لا تعتمد على نقل السيارة من موقعها وحده بوصفه
                دليلاً على انتهاء مسؤوليتك، بل تابع الطلب حتى يصلك ما يؤكد
                الإتمام.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                شروط إسقاط المركبات في السعودية
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                تختلف تفاصيل المعاملة بحسب حالة السيارة وسجلاتها والإجراءات
                المعمول بها، لذلك اعتبر النقاط التالية قائمة عامة للتحضير،
                وتحقق من المتطلبات المحدثة لدى أبشر أو مركز التشليح المعتمد قبل
                التسليم:
              </p>
              <ul className="mt-4 list-disc space-y-2 pr-6 text-sm sm:text-base leading-relaxed text-slate-300">
                <li>
                  تجهيز وثائق ملكية المركبة وبيانات تسجيلها والتحقق من صلاحية
                  المستندات المطلوبة لإثبات ارتباط السيارة بمالكها.
                </li>
                <li>
                  التأكد من عدم وجود مخالفات أو رسوم مستحقة على المركبة؛ فإذا
                  ظهرت مبالغ أو مطالبات، استفسر عن تسويتها قبل متابعة الطلب.
                </li>
                <li>
                  تسليم المركبة إلى تشليح معتمد مشارك في الإجراء، والحصول على
                  إثبات يوضح استلامها والبيانات اللازمة لمتابعة الإسقاط.
                </li>
                <li>
                  تسليم لوحات المركبة وفق الإجراء المعتمد، وعدم اعتبار المعاملة
                  مكتملة قبل إنهاء خطوة اللوحات وتأكيد الإسقاط.
                </li>
              </ul>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                لا تفترض أن وجود استمارة منتهية أو اختلاف حالة السيارة يعفيك
                تلقائياً من أي متطلب. اسأل المركز والجهة المختصة عن الإجراء
                المناسب لحالتك، واحتفظ بإيصالات السداد أو التسليم والإشعارات
                التي تصلك أثناء الطلب.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                المستندات المطلوبة قبل ما تبدأ
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                جهّز ما يتوفر لديك قبل نقل السيارة أو بدء الطلب، حتى يسهل
                التحقق من بيانات المالك والمركبة. قد تطلب الجهة مستندات إضافية
                تبعاً لظروف المعاملة، لذلك تواصل معها مسبقاً ولا ترسل أصول
                مستنداتك إلى جهة غير موثوقة.
              </p>
              <ul className="mt-4 list-disc space-y-2 pr-6 text-sm sm:text-base leading-relaxed text-slate-300">
                <li>الهوية الوطنية أو الإقامة للتحقق من بيانات المالك.</li>
                <li>استمارة السيارة (رخصة السير) إن كانت متوفرة.</li>
                <li>لوحات المركبة لتسليمها ضمن الإجراء.</li>
                <li>إثبات الملكية إن وُجد، وأي مستند يطلبه المركز المعتمد.</li>
              </ul>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                قارن بيانات المستندات بمعلومات المركبة وتأكد من وضوح صورها إذا
                طُلب إرسالها إلكترونياً. وإذا كنت تتصرف نيابة عن المالك، اسأل
                مسبقاً عن التفويض أو الإثبات المقبول قبل ترتيب السحب؛ فالتأكد
                المبكر يوفر وقتاً ويقلل احتمال توقف المعاملة بعد وصول السيارة
                إلى المركز.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                خطوات إسقاط المركبة عبر أبشر خطوة بخطوة
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                اتبع الترتيب العام التالي، مع الالتزام بما يظهر لك في المنصة
                والتعليمات التي يقدمها مركز التشليح المعتمد. أسماء الأقسام
                والخيارات قد تتغير، لذا لا تعتمد على وصف قديم لقوائم أبشر.
              </p>
              <ol className="mt-4 list-decimal space-y-4 pr-6 text-sm sm:text-base leading-relaxed text-slate-300">
                <li>
                  <strong className="text-white">
                    سلّم السيارة إلى تشليح معتمد:
                  </strong>{" "}
                  اتفق مع المركز على استلام المركبة وتأكد من أنه معتمد لإتمام
                  إجراء الإسقاط. سلّمه السيارة واللوحات والمستندات المطلوبة،
                  واطلب ما يثبت التسليم والبيانات التي ستحتاج إليها عند متابعة
                  الطلب.
                </li>
                <li>
                  <strong className="text-white">ادخل إلى منصة أبشر:</strong>{" "}
                  استخدم حساب المالك المخول وراجع أن بيانات الحساب والمركبة
                  صحيحة. لا تشارك كلمة المرور أو رمز التحقق مع أي شخص؛ أدخل
                  البيانات السرية بنفسك داخل القنوات الرسمية فقط.
                </li>
                <li>
                  <strong className="text-white">
                    اختر خدمة إسقاط المركبات:
                  </strong>{" "}
                  انتقل إلى خدمات المرور وابحث عن خدمة إسقاط المركبات، ثم اقرأ
                  التعليمات المعروضة قبل الانتقال إلى الخطوة التالية. إذا لم
                  تظهر لك الخدمة أو واجهت اختلافاً، ارجع إلى دعم المنصة أو
                  المركز بدلاً من اختيار خدمة غير مناسبة.
                </li>
                <li>
                  <strong className="text-white">
                    أدخل بيانات المركبة واختر مركز التشليح:
                  </strong>{" "}
                  طابق المعلومات المطلوبة مع وثائق السيارة وإثبات التسليم،
                  واختر المركز المعتمد الذي استلم المركبة. راجع البيانات
                  بعناية، لأن الخطأ في رقم أو اختيار مركز مختلف قد يؤخر إكمال
                  المعاملة.
                </li>
                <li>
                  <strong className="text-white">
                    أكّد الطلب وتابع حالته:
                  </strong>{" "}
                  بعد مراجعة البيانات، أرسل الطلب بالطريقة التي تعرضها المنصة
                  واحتفظ برقم المعاملة أو ما يثبت تقديمها. تابع حالتها حتى يصلك
                  إشعار إتمام الإسقاط، وتواصل مع المركز إذا طُلب استكمال خطوة
                  أو مستند إضافي.
                </li>
              </ol>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                هذه خطوات إرشادية عامة وليست بديلاً عن التعليمات الرسمية
                الظاهرة في حسابك؛ فالمنصة قد تحدّث ترتيب الخيارات أو متطلباتها.
                المهم أن تتأكد من تطابق بيانات السيارة والمركز، وأن تحتفظ بما
                يثبت التسليم، وألا تعتبر نقل السيارة وحده إتماماً للإجراء قبل
                استلام إشعار الإسقاط.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                إسقاط اللوحات: إيه اللي بيحصل للوحات؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                اللوحات جزء من بيانات المركبة، ولذلك تُسلّم ضمن مسار الإسقاط
                وتُعالج أو تُتلف وفق الإجراء المعتمد لدى الجهة المختصة. سلّم
                اللوحات إلى المركز أو الجهة التي توجهك إليها المنصة، ولا
                تحتفظ بها أو تتصرف فيها من تلقاء نفسك من دون توجيه رسمي. إذا
                كانت لوحة مفقودة أو تعذر تسليمها، اشرح الحالة للمركز واستفسر
                عن طريقة تسجيلها قبل إكمال الطلب.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                لا تعتبر إسقاط المركبة مكتملاً لمجرد خروج السيارة من موقعك أو
                استلام التشليح لها. تأكد من تسليم اللوحات واستيفاء ما يظهر لك
                من خطوات، ثم تابع الطلب حتى تتلقى تأكيداً بإتمام الإسقاط. احتفظ
                بالإشعار وإثبات التسليم للرجوع إليهما إذا احتجت إلى مراجعة
                بيانات المركبة لاحقاً.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                الفرق بين إسقاط المركبة وبيعها تشليح
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                بيع السيارة للتشليح هو الاتفاق التجاري على تسليم المركبة
                واستلام قيمتها، أما الإسقاط عبر أبشر فهو الإجراء الرسمي الذي
                ينهي تسجيلها في سجلك المروري. كل خطوة لها غرض مختلف، ولذلك لا
                يغني البيع وحده عن متابعة الإسقاط، كما أن تقديم طلب الإسقاط
                لا يعني أن البيع أو تسليم المركبة قد تم. ابدأ بالتواصل مع
                <Link
                  href="/tashleeh-jeddah"
                  className="mx-1 text-[#38bdf8] underline font-semibold"
                >
                  تشليح جدة
                </Link>
                المعتمد للتأكد من التسليم وإثباته، ثم أكمل الخطوات النظامية
                بالترتيب وتابع حالة الطلب حتى صدور إشعار الإتمام. بهذه الطريقة
                تجمع بين إنهاء المعاملة التجارية وإخلاء مسؤوليتك عن المركبة
                رسمياً، بدلاً من افتراض أن إحداهما تكفي عن الأخرى.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                كم تسوى سيارتك قبل الإسقاط؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                حتى إن كانت السيارة متضررة أو متوقفة، فقد تبقى لبعض أجزائها
                قيمة، كما تختلف قيمة الخردة بحسب حالة المركبة ومكوناتها. قبل
                التسليم، اجمع معلومات واضحة عن نوع السيارة وطرازها وسنة
                صنعها، وصوّر حالتها من زوايا مختلفة وأظهر مواضع الضرر وما إذا
                كانت تعمل أو تتحرك. تساعد هذه التفاصيل على تكوين تقدير أوضح
                ومقارنة العرض الذي تتلقاه، بدلاً من اتخاذ قرار سريع من دون
                معرفة ما الذي يشمله السعر.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                اسأل عن قيمة المركبة وآلية السحب وما يتضمنه الاتفاق، واطلب
                توضيحاً كتابياً لما ستستلمه وما الذي سيتولى المركز إنجازه.
                يمكنك طلب
                <Link
                  href="/car-valuation-jeddah"
                  className="mx-1 text-[#38bdf8] underline font-semibold"
                >
                  تثمين سيارتك المصدومة
                </Link>
                قبل الإسقاط لمعرفة قيمة السيارة على أساس حالتها والقطع القابلة
                للاستفادة. لا تسلّمها قبل وضوح المبلغ والخطوات، واحتفظ بنسخة
                من الاتفاق وإثبات استلام المركبة.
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
                جاهز تسقط مركبتك؟
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                أرسل صور سيارتك وموقعها عبر واتساب على 0508374454 للاستفسار عن
                التقييم والسحب وخطوات إسقاط المركبة داخل جدة.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                تعرف على الخدمة والتفاصيل الكاملة ل{" "}
                <Link
                  href="/isqat-markabat-jeddah"
                  className="text-[#38bdf8] underline font-semibold"
                >
                  تسقيط اللوحات مجانًا
                </Link>
                .
              </p>
              <Link
                href="/isqat-markabat-jeddah"
                className="mt-3 inline-block text-sm font-bold text-[#38bdf8] underline"
              >
                شراء سيارات مع إسقاط فوري بجدة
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
