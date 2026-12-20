"use client";

import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, CarFront, ShieldCheck, MapPin } from "lucide-react";

const JEDDAH_NEIGHBORHOODS = [
  "الحمدانية",
  "بريمان",
  "أبحر الشمالية والجنوبية",
  "الصفا",
  "المروة",
  "السامر",
  "النسيم",
  "الروضة",
  "الفيحاء",
  "خمرة وجنوب جدة",
];

export default function AboutSection() {
  return (
    <section
      id="about"
      dir="rtl"
      aria-labelledby="about-title"
      className="relative overflow-hidden bg-background py-8 sm:py-12"
    >
      {/* Background Decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-[var(--brand)]/5 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-20 h-80 w-80 rounded-full bg-[var(--brand-light)]/5 blur-3xl"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* ========================================================
              RIGHT COLUMN
          ======================================================== */}
          <div className="flex flex-col">
            {/* Eyebrow */}
            <span className="mb-3 w-fit text-sm font-bold tracking-wide text-[var(--brand-light)]">
              من نحن — قيّمها كار
            </span>

            {/* Heading */}
            <h2
              id="about-title"
              className="max-w-2xl text-3xl font-extrabold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl"
            >
              شريكك الموثوق لشراء السيارات التالفة{" "}
              <span className="text-[var(--brand-light)]">
                والمصدومة مع إسقاط اللوحات في جدة
              </span>
            </h2>

            {/* Description */}
            <p className="mt-6 max-w-2xl text-base leading-[1.9] text-[var(--foreground-secondary)] sm:text-lg">
              نشتري في <strong>قيّمها كار</strong> جميع أنواع السيارات التشليح
              والتالفة والمتعطلة والسكراب والمصدومة (سواء مصدومة من الأمام أو
              الخلف أو الجانب) في جميع أحياء جدة، بتقييم فوري وسعر كاش عادل،
              مع سحب مجاني بالسطحة من أمام المنزل وإتمام إجراءات{" "}
              <strong>شراء مع إسقاط المركبات واللوحات في جدة</strong> دون تعقيد أو
              رسوم مخفية.
              {" "}نوفر أيضًا{" "}
              <Link
                href="/isqat-markabat-jeddah"
                className="text-[var(--brand-light)] underline font-semibold"
              >
                شراء سيارات مع إسقاط فوري بجدة
              </Link>{" "}
              عبر أبشر في نفس اليوم. ونغطي أيضًا{" "}
              <Link
                href="/blog/tashleeh-alkhamrah-jeddah"
                className="text-[var(--brand-light)] underline font-semibold"
              >
                تشليح الخمرة جنوب جدة
              </Link>
              ، مع{" "}
              <Link
                href="/blog/makbas-industrial-city-jeddah"
                className="text-[var(--brand-light)] underline font-semibold"
              >
                شراء سيارات مكبس في المدينة الصناعية الثالثة
              </Link>
              .
            </p>

            {/* Hyper-Local Jeddah Neighborhoods Badges */}
            <div className="mt-5 flex flex-wrap gap-2">
              {JEDDAH_NEIGHBORHOODS.map((area) => (
                <span
                  key={area}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1 text-xs font-medium text-[var(--foreground-secondary)]"
                >
                  {area}
                </span>
              ))}
            </div>

            {/* Image */}
            <div className="mt-8 relative w-full overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] shadow-2xl">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/aboutImage.webp"
                  alt="شراء السيارات المتعطلة والتالفة والتشليح وإسقاط اللوحات الفوري في جدة — قيّمها كار"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />

                {/* Dark Overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                />

                {/* Image Bottom Content */}
                <div className="absolute bottom-5 right-5 left-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="mb-1 text-xs font-medium text-white/80">
                      تغطية ميدانية سريعة 24/7
                    </p>

                    <p className="text-lg font-bold text-white sm:text-xl">
                      نخدم جدة بكامل أحيائها
                    </p>
                  </div>

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md">
                    <MapPin size={20} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ========================================================
              LEFT COLUMN — TIMELINE
          ======================================================== */}
          <div className="relative flex flex-col justify-center lg:py-8">
            {/* Timeline Heading */}
            <div className="mb-6 lg:mb-8">
              <span className="text-xs font-bold tracking-wider text-[var(--brand-light)] uppercase">
                مميزات التعامل مع قيّمها كار
              </span>

              <h3 className="text-2xl font-bold text-[var(--foreground)] mt-1">
                لماذا يختارنا العملاء لبيع سياراتهم في جدة؟
              </h3>
            </div>

            {/* Timeline */}
            <div className="relative px-2 sm:px-0">
              {/* Central Line */}
              <div
                aria-hidden="true"
                className="
                  absolute
                  right-6
                  sm:right-1/2
                  top-4
                  bottom-4
                  w-0.5
                  bg-gradient-to-b
                  from-[var(--brand)]/10
                  via-[var(--brand)]/50
                  to-[var(--brand)]/10
                  transform
                  sm:translate-x-1/2
                "
              />

              <div className="space-y-8 relative">
                {/* ITEM 1 */}
                <div className="relative flex items-center sm:justify-start">
                  <div className="w-full sm:w-[calc(50%-2rem)] sm:ml-auto pr-12 sm:pr-0">
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 p-5 shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40">
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand-light)]">
                        <BadgeCheck size={20} />
                      </div>

                      <h4 className="text-base font-bold text-[var(--foreground)]">
                        تقييم فوري وأعلى سعر كاش في جدة
                      </h4>

                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[var(--foreground-secondary)]">
                        نقيّم السيارة المصدومة أو المتعطلة حسب حالتها وقيمة
                        قطعها الفعلية خلال دقائق مع دفع فوري.
                      </p>
                    </div>
                  </div>

                  <div className="absolute right-6 sm:right-1/2 transform translate-x-1/2 w-4 h-4 rounded-full bg-[var(--brand)] border-4 border-background shadow-md hidden sm:block" />
                </div>

                {/* ITEM 2 */}
                <div className="relative flex items-center sm:justify-end">
                  <div className="w-full sm:w-[calc(50%-2rem)] sm:mr-auto pr-12 sm:pr-0">
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 p-5 shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40">
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand-light)]">
                        <ShieldCheck size={20} />
                      </div>

                      <h4 className="text-base font-bold text-[var(--foreground)]">
                        شراء سيارات مع إسقاط مركبات ولوحات بجدة
                      </h4>

                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[var(--foreground-secondary)]">
                        نتم الشراء والإجراءات النظامية لنقل الملكية وإسقاط
                        اللوحات في جدة دون تعقيد أو رسوم مخفية.
                      </p>
                    </div>
                  </div>

                  <div className="absolute right-6 sm:right-1/2 transform translate-x-1/2 w-4 h-4 rounded-full bg-[var(--brand)] border-4 border-background shadow-md hidden sm:block" />
                </div>

                {/* ITEM 3 */}
                <div className="relative flex items-center sm:justify-start">
                  <div className="w-full sm:w-[calc(50%-2rem)] sm:ml-auto pr-12 sm:pr-0">
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 p-5 shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40">
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand-light)]">
                        <CarFront size={20} />
                      </div>

                      <h4 className="text-base font-bold text-[var(--foreground)]">
                        سطحة مجانية من أمام المنزل بجدة
                      </h4>

                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[var(--foreground-secondary)]">
                        نوفر سحب ونقل السيارة المصدومة أو التالفة بسطحة خاصة
                        مجاناً من كافة أحياء جدة.
                      </p>
                    </div>
                  </div>

                  <div className="absolute right-6 sm:right-1/2 transform translate-x-1/2 w-4 h-4 rounded-full bg-[var(--brand)] border-4 border-background shadow-md hidden sm:block" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
