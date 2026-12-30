import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  Phone,
  MessageCircle,
  FileCheck2,
  Truck,
  Clock,
  MapPin,
  ArrowRight,
  HelpCircle,
  Scale,
} from "lucide-react";
import Footer from "../components/layout/Footer";
import WhatsAppLink from "../components/WhatsAppLink";

const PHONE_DISPLAY = "0508374454";
const PHONE_TEL = "+966508374454";

export const metadata: Metadata = {
  title: {
    absolute:
      "شراء سيارات مع إسقاط فوري بجدة عبر أبشر — تسقيط اللوحات مجانًا عند البيع | 0508374454 | قيّمها كار",
  },
  description:
    "نشتري سيارتك التالفة أو المصدومة في جدة بأعلى سعر كاش، ونخلص إسقاطها فوريًا عبر أبشر وتسقيط اللوحات مجانًا عند البيع، مع سحب مجاني من موقعك. اتصل أو واتساب 0508374454.",
  keywords: [
    "اسقاط مركبات فوري بجده",
    "اسقاط مركبات فوري جدة",
    "إسقاط المركبات القديمة بدون رسوم",
    "اسقاط لوحات سيارات جدة",
    "طريقة اسقاط المركبات ابشر جدة",
    "شراء سيارات تالفة واسقاط لوحات جدة",
    "تشليح بريمان جدة",
    "قيّمها كار",
  ],
  alternates: {
    canonical: "https://qeemahcar.com/isqat-markabat-jeddah",
  },
  openGraph: {
    title:
      "شراء سيارات مع إسقاط فوري بجدة عبر أبشر — تسقيط اللوحات مجانًا عند البيع | 0508374454 | قيّمها كار",
    description:
      "نشتري سيارتك التالفة أو المصدومة في جدة بأعلى سعر كاش، ونخلص إسقاطها فوريًا عبر أبشر وتسقيط اللوحات مجانًا عند البيع، مع سحب مجاني من موقعك. اتصل أو واتساب 0508374454.",
    url: "https://qeemahcar.com/isqat-markabat-jeddah",
    siteName: "قيّمها كار لشراء السيارات المصدومة وإسقاط المركبات في جدة",
    locale: "ar_SA",
    type: "website",
  },
};

const STEPS = [
  {
    number: "01",
    title: "أرسل صور السيارة والاستمارة عبر واتساب",
    description:
      "تواصل معنا على الرقم 0508374454 وأرسل صور السيارة التالفة أو المصدومة أو القديمة مع موقعك في أي حي من أحياء جدة.",
  },
  {
    number: "02",
    title: "استلم أعلى سعر كاش فوري + سطحة مجانية",
    description:
      "نقوم بتقييم السيارة خلال 15 دقيقة ودفع المبلغ كاش أو تحويل بنكي مباشر، مع إرسال سطحة خاصة مجانية لسحب المركبة من أمام منزلك.",
  },
  {
    number: "03",
    title: "شراء مع إسقاط فوري للوحات والمركبة عبر أبشر",
    description:
      "عند شراء المركبة، نُنهي إجراءات إسقاطها ولوحاتها رسمياً عبر نظام أبشر ومراكز التشليح المعتمدة في جدة ونزودك بإثبات إخلاء المسؤولية.",
  },
];

const REQUIREMENTS = [
  "صورة الهوية الوطنية أو الإقامة لمالك المركبة (أو المفوض الرسمي).",
  "صورة استمارة السيارة (نقبل المركبات سواء كانت الاستمارة سارية أو منتهية الصلاحية).",
  "رمز التحقق المرسل من منصة أبشر لحظة تسليم المركبة واللوحات لإتمام الإسقاط الفوري.",
  "لا يُشترط وجود فحص دوري ساري المفعول لإتمام البيع وإسقاط اللوحات.",
  "نتكفل باستلام اللوحات وسحب السيارة بالسطحة مجاناً 100% من جميع أحياء جدة.",
];

const COMPARISON = [
  {
    point: "رسوم التجديد والمخالفات",
    absher: "تتوقف كافة رسوم التجديد والالتزامات فوراً بمجرد الإسقاط",
    ignore: "تراكم رسوم تجديد رخصة السير ومخالفات الوقوف الطويل",
  },
  {
    point: "العائد المالي للمالك",
    absher: "تستلم أعلى سعر كاش فوري مقابل قيمة السيارة والقطع السليمة",
    ignore: "تتآكل قيمة المركبة تحت الشمس وتفقد قيمتها السوقية",
  },
  {
    point: "تكلفة السطحة والإجراءات",
    absher: "مجانية 100% — لا تدفع أي رسوم على الإسقاط أو السحب",
    ignore: "تتحمل أجرة السطحة والتنقل بين الورش والتشاليح بنفسك",
  },
];

const FAQS = [
  {
    q: "هل يتم شراء سيارتك وإسقاط اللوحات في جدة في نفس اليوم؟",
    a: "نعم، عند شراء المركبة نُنهي إجراءات إسقاطها ولوحاتها عبر منصة أبشر في نفس يوم استلام السيارة، ونزودك بإشعار إخلاء المسؤولية الرسمي فوراً.",
  },
  {
    q: "كيف يتم شراء سيارتك القديمة وإسقاطها بدون رسوم في جدة؟",
    a: "عند بيع سيارتك القديمة أو التالفة أو المصدومة لنا، لا تدفع أي رسوم إدارية أو أجور سطحة؛ نتكفل بالسحب وبإسقاط اللوحات عبر أبشر عند إتمام الشراء ونُسلّمك قيمة السيارة كاش.",
  },
  {
    q: "هل يمكن شراء السيارة وإسقاط لوحاتها إذا كانت الاستمارة منتهية أو من دون فحص دوري؟",
    a: "نعم، نقبل شراء السيارات المصدومة والتالفة والقديمة في جدة ونُكمل إسقاط لوحاتها عبر أبشر عند إتمام البيع سواء كانت الاستمارة سارية أو منتهية، ولا يُشترط وجود فحص دوري ساري المفعول.",
  },
  {
    q: "هل يشترط تسليم السيارة فعلياً لإتمام شراء وإسقاطها عبر أبشر؟",
    a: "نعم، وفق الإجراءات المعتمدة، يتم شراء وتسليم المركبة التالفة أو القديمة مع لوحاتها ومستنداتها لإتمام الإسقاط عبر أبشر وإصدار إشعار إخلاء المسؤولية.",
  },
  {
    q: "ما هي أحياء جدة المشمولة بخدمة السحب المجاني وإسقاط المركبات؟",
    a: "نغطي جميع أحياء جدة على مدار 24 ساعة: الحمدانية، بريمان، أبحر الشمالية والجنوبية، الصفا، المروة، السامر، النسيم، الروضة، الفيحاء، قويزة، الوزيرية، الخمرة، وشمال وجنوب جدة.",
  },
  {
    q: "كم يستغرق إسقاط المركبة الفوري في جدة؟",
    a: "بعد تسليم السيارة واستكمال البيانات والمستندات المطلوبة، تُتابع إجراءات الإسقاط عبر أبشر، وغالباً ما تكتمل في نفس اليوم. قد تختلف المدة بحسب حالة المركبة ومتطلبات المعاملة.",
  },
  {
    q: "هل تسقيط اللوحات مجانًا فعلًا؟ وما الذي يشمله؟",
    a: "عند الاتفاق على شراء السيارة، تشمل خدمتنا ترتيب السحب المجاني ومتابعة إجراءات إسقاط المركبة واللوحات عبر أبشر دون رسوم خدمة إضافية. نوضح تفاصيل الاتفاق قبل استلام السيارة.",
  },
  {
    q: "ما الأوراق المطلوبة لإسقاط السيارة عبر أبشر؟",
    a: "جهّز هوية المالك أو إقامته، واستمارة السيارة إن توفرت، ولوحات المركبة وإثبات الملكية عند الحاجة. قد تختلف المتطلبات حسب حالة السيارة، لذا تحقق من التعليمات الظاهرة في أبشر أو لدى المركز المعتمد.",
  },
  {
    q: "هل تشترون السيارة حتى لو الاستمارة منتهية؟",
    a: "نعم، يمكننا تقييم وشراء السيارة إذا كانت الاستمارة منتهية. يُستكمل الإسقاط وفق بيانات المركبة ومتطلبات أبشر النظامية.",
  },
  {
    q: "هل السحب من موقعي داخل جدة مجاني؟",
    a: "نعم، نوفر سحباً بسطحة مجانية من موقعك داخل أحياء جدة عند الاتفاق على شراء السيارة. ننسق معك موعد الاستلام ومكانه قبل إرسال السطحة.",
  },
];

const JEDDAH_AREAS = [
  "حي الحمدانية",
  "حي بريمان",
  "أبحر الشمالية والجنوبية",
  "حي الصفا",
  "حي المروة",
  "حي السامر",
  "حي النسيم",
  "حي الروضة",
  "حي الفيحاء",
  "قويزة والخمرة",
  "حي الجامعة",
  "شمال وجنوب جدة",
];

export default function IsqatMarkabatJeddahPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://qeemahcar.com/isqat-markabat-jeddah#service",
        name: "اسقاط مركبات فوري بجده مع شراء السيارات التشليح والمصدومة والقديمة",
        description:
          "خدمة إسقاط مركبات ولوحات السيارات التالفة والقديمة والمصدومة فوراً في جدة عبر منصة أبشر بدون رسوم مع الدفع الكاش الفوري والسطحة المجانية.",
        provider: {
          "@id": "https://qeemahcar.com/#autodealer",
        },
        areaServed: {
          "@type": "City",
          name: "جدة",
        },
        url: "https://qeemahcar.com/isqat-markabat-jeddah",
      },
      {
        "@type": "FAQPage",
        "@id": "https://qeemahcar.com/isqat-markabat-jeddah#faq",
        mainEntity: FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "الرئيسية — قيّمها كار",
            item: "https://qeemahcar.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "شراء سيارات مع إسقاط فوري بجدة",
            item: "https://qeemahcar.com/isqat-markabat-jeddah",
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div
        dir="rtl"
        className="min-h-screen bg-[#090e17] text-white pt-28 pb-16 overflow-hidden"
      >
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl mb-6">
          <nav
            aria-label="مسار الصفحة"
            className="flex items-center gap-2 text-xs sm:text-sm text-slate-400"
          >
            <Link
              href="/"
              className="hover:text-[#38bdf8] transition-colors flex items-center gap-1"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>الرئيسية (قيّمها كار)</span>
            </Link>
            <span>/</span>
            <span className="text-[#38bdf8] font-semibold">
              شراء سيارات مع إسقاط فوري بجدة
            </span>
          </nav>
        </div>

        {/* Hero Section */}
        <section className="relative container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-6 sm:py-10">
          <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#131f33] via-[#0f172a] to-[#090e17] p-5 sm:p-8 lg:p-12 shadow-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#38bdf8]/10 border border-[#38bdf8]/30 px-4 py-1.5 text-xs sm:text-sm font-bold text-[#38bdf8] mb-4 sm:mb-5">
              <ShieldCheck className="w-4 h-4" />
              <span>شراء مع إسقاط نظامي فوري عبر أبشر — بدون رسوم إضافية</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.25] tracking-tight text-white max-w-4xl">
              شراء سيارتك مع إسقاط فوري في جدة
            </h1>

            <p className="mt-4 sm:mt-5 text-base sm:text-lg leading-relaxed text-slate-300 max-w-3xl">
              هل لديك سيارة مصدومة، تالفة، متعطلة، أو قديمة في{" "}
              <strong>جدة</strong> وتريد بيعها والحصول على سعر كاش؟ في{" "}
              <strong>قيّمها كار</strong> نشتري سيارتك، ونتولى سحبها بسطحة خاصة
              مجانية من موقعك ونُكمل إجراءات <strong>إسقاط اللوحات والمركبة عبر
              أبشر</strong> عند إتمام الشراء (سواء كانت الاستمارة سارية أو منتهية).
              ملحوظة: لا نقدم خدمة إسقاط منفصلة — الإسقاط يتم عند شراء السيارة منك،
              فتخرج من عندنا بالكاش ولوحاتك مسقطة نظاميًا.
              {" "}لمزيد عن الحالات المنتهية، راجع{" "}
              <Link
                href="/blog/sell-car-expired-registration-jeddah"
                className="font-semibold text-[#38bdf8] underline"
              >
                بيع سيارة منتهية الاستمارة
              </Link>
              .
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
              <WhatsAppLink
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-2xl bg-[#22c55e] hover:bg-[#16a34a] px-8 py-4 text-base font-bold text-white shadow-[0_10px_25px_-5px_rgba(34,197,94,0.4)] transition-all hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                <span>اطلب شراء سيارتك مع إسقاط اللوحات عبر واتساب</span>
              </WhatsAppLink>

              <a
                href={`tel:${PHONE_TEL}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/5 hover:bg-white/10 px-8 py-4 text-base font-bold text-white transition-all"
              >
                <Phone className="w-5 h-5 text-[#38bdf8]" />
                <span>اتصال فوري:</span>
                <span dir="ltr" className="text-[#38bdf8]">
                  {PHONE_DISPLAY}
                </span>
              </a>
            </div>

            {/* Trust Highlights */}
            <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-6 sm:pt-8 border-t border-white/10">
              <div className="flex items-center gap-3 rounded-2xl bg-white/[0.03] p-4 border border-white/5">
                <FileCheck2 className="w-7 h-7 text-[#38bdf8] shrink-0" />
                <div>
                  <h2 className="text-sm font-bold text-white">
                    إخلاء مسؤولية رسمي عبر أبشر
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    شراء مع إسقاط فوري للوحات والمركبة في نفس اليوم
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-white/[0.03] p-4 border border-white/5">
                <Truck className="w-7 h-7 text-[#38bdf8] shrink-0" />
                <div>
                  <h2 className="text-sm font-bold text-white">
                    سطحة مجانية لجميع أحياء جدة
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    نقل وسحب السيارة التالفة من أمام منزلك مجاناً
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-white/[0.03] p-4 border border-white/5">
                <Clock className="w-7 h-7 text-[#38bdf8] shrink-0" />
                <div>
                  <h2 className="text-sm font-bold text-white">
                    دفع كاش فوري خلال 15–30 دقيقة
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    أعلى سعر شراء للسيارات المصدومة والتشليح بجدة
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Steps Section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8 sm:py-10">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
              خطوات شراء وإسقاط المركبة في جدة
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">
              كيف نشتري سيارتك التالفة ونُسقط لوحاتها فوراً في 3 خطوات؟
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-3xl border border-white/10 bg-[#111927] p-5 sm:p-7 flex flex-col justify-between hover:border-[#38bdf8]/40 transition-all"
              >
                <div>
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#38bdf8]/10 text-[#38bdf8] font-extrabold text-lg mb-4">
                    {step.number}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-2 sm:mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison Table */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-6 sm:py-8">
          <div className="rounded-3xl border border-white/10 bg-[#111927] p-5 sm:p-8">
            <div className="inline-flex items-center gap-2 text-[#38bdf8] text-xs font-bold mb-2">
              <Scale className="w-4 h-4" />
              <span>لماذا يُفضل الإسقاط الفوري؟</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-5!">
              مقارنة بين إسقاط المركبة الفوري عبر أبشر وتركها مسجلة باسمك
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full text-right border-collapse text-sm">
                <thead>
                  <tr className="bg-[#38bdf8]/15 text-[#38bdf8]">
                    <th className="p-3.5 font-bold">وجه المقارنة</th>
                    <th className="p-3.5 font-bold">الإسقاط عبر قيّمها كار</th>
                    <th className="p-3.5 font-bold">ترك المركبة دون إسقاط</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((row) => (
                    <tr
                      key={row.point}
                      className="border-t border-white/10 odd:bg-white/[0.02]"
                    >
                      <td className="p-3.5 font-bold text-white">{row.point}</td>
                      <td className="p-3.5 font-semibold text-emerald-400">
                        {row.absher}
                      </td>
                      <td className="p-3.5 text-slate-400">{row.ignore}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Requirements & Neighborhoods Grid */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8 sm:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Requirements Box */}
            <div className="rounded-3xl border space-y-5! border-white/10 bg-[#111927] p-5 sm:p-7">
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3 sm:mb-4">
                متطلبات شراء وإسقاط اللوحات والمركبات التالفة في جدة
              </h2>
              <p className="text-sm text-slate-300 mb-5 sm:mb-6 leading-relaxed">
                لا نطلب منك أي إجراءات معقدة أو مراجعة للمرور؛ كل ما نحتاجه
                لإتمام شراء السيارة وإسقاط لوحاتها فوراً:
              </p>
              <ul className="space-y-4">
                {REQUIREMENTS.map((req, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-slate-200"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#22c55e] shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Neighborhoods Box */}
            <div className="rounded-3xl border space-y-5! border-white/10 bg-[#111927] p-5 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-[#38bdf8] text-xs font-bold mb-3">
                  <MapPin className="w-4 h-4" />
                  <span>تغطية ميدانية شاملة 24/7</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-3! sm:mb-4!">
                  أحياء جدة المشمولة بخدمة الشراء والسطحة وإسقاط المركبات
                </h2>
                <p className="text-sm text-slate-300 mb-5! sm:mb-6! leading-relaxed">
                  أينما كان موقع سيارتك المتعطلة أو المصدومة داخل مدينة جدة،
                  تصلك سطحتنا الخاصة مجاناً خلال دقائق لاستلام السيارة وإنهاء
                  إجراءات الإسقاط:
                </p>

                <div className="flex flex-wrap gap-2">
                  {JEDDAH_AREAS.map((area) => (
                    <span
                      key={area}
                      className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-200"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
                <span className="text-sm text-slate-300">
                  تواصل مباشر مع قسم التقييم وإسقاط اللوحات بجدة:
                </span>
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#38bdf8] px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-[#38bdf8]/90 transition-all"
                >
                  <Phone className="w-4 h-4" />
                  <span dir="ltr">{PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8 sm:py-10">
          <div className="rounded-3xl border border-white/10 bg-[#111927] p-5 sm:p-8 lg:p-10">
            <div className="flex items-center gap-2 text-[#38bdf8] text-xs font-bold mb-3">
              <HelpCircle className="w-4 h-4" />
              <span>أسئلة شائعة حول الشراء والإسقاط في جدة</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-6 sm:mb-8!">
              كل ما تود معرفته عن شراء السيارة وإسقاط اللوحات في جدة
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {FAQS.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/10 bg-[#090e17]/70 p-4 sm:p-5"
                >
                  <h3 className="text-base font-bold text-[#38bdf8] mb-2">
                    {faq.q}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>

            {/* Internal Linking Strip */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-400">
              <span className="font-bold text-white">خدمات وأدلة ذات صلة في جدة:</span>
              <Link href="/tashleeh-jeddah" className="text-[#38bdf8] hover:underline">
                شراء سيارات تشليح ومصدومة بجدة
              </Link>
              <span>•</span>
              <Link href="/damaged-cars-jeddah" className="text-[#38bdf8] hover:underline">
                شراء سيارات متعطلة وأعطال المحركات
              </Link>
              <span>•</span>
              <Link href="/rear-front-damaged-cars" className="text-[#38bdf8] hover:underline">
                تثمين الصدمات الخلفية والأمامية
              </Link>
              <span>•</span>
              <Link href="/blog" className="text-[#38bdf8] hover:underline">
                شروط إسقاط المركبات عبر أبشر
              </Link>
              <span>•</span>
              <Link
                href="/blog/fast-damaged-car-valuation-jeddah"
                className="text-[#38bdf8] hover:underline"
              >
                تقييم سيارتك خلال 15 دقيقة
              </Link>
            </div>
            <Link
              href="/blog/isqat-markabat-jeddah-steps"
              className="group mt-4 block rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-[#38bdf8]/50 hover:bg-[#38bdf8]/[0.06] transition-all"
            >
              <span className="text-sm font-bold text-[#38bdf8] group-hover:underline">
                دليل شراء السيارة ثم إسقاطها عبر أبشر بالتفصيل
              </span>
            </Link>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}