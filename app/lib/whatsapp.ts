export const WHATSAPP_PHONE = "966508374454";

export function getWhatsAppSourceLabel(pathname: string): string {
  if (pathname === "/") return "الرئيسية";
  if (pathname === "/isqat-markabat-jeddah") return "إسقاط المركبات";
  if (pathname === "/tashleeh-jeddah") return "تشليح جدة";
  if (pathname === "/damaged-cars-jeddah") return "سيارات متعطلة";
  if (pathname === "/car-valuation-jeddah") return "تثمين السيارات";
  if (pathname === "/rear-front-damaged-cars") return "السيارات المصدومة";
  if (pathname === "/scrap-car-brands-jeddah") return "ماركات التشليح";
  if (pathname === "/blog") return "المدونة";
  if (pathname.includes("isqat-markabat-jeddah-steps"))
    return "مقال إسقاط المركبة";
  if (pathname.includes("sell-scrap-car-jeddah"))
    return "مقال السكراب";
  if (pathname.includes("sell-scrap-old-cars-jeddah"))
    return "مقال سيارات السكراب";
  if (pathname.includes("fast-damaged-car-valuation-jeddah"))
    return "مقال التثمين";
  if (pathname.includes("tashleeh-alkhamrah-jeddah"))
    return "تشليح الخمرة";
  if (pathname.includes("makbas-industrial-city-jeddah"))
    return "مقال سيارات المكبس";
  if (pathname.includes("tashleeh-almahjar-jeddah"))
    return "تشليح المحجر والجامعة";
  if (pathname.includes("sell-damaged-car-steps-jeddah"))
    return "دليل بيع سيارة مصدومة";
  if (pathname.includes("sell-car-expired-registration-jeddah"))
    return "مقال استمارة منتهية";
  if (pathname.startsWith("/blog/")) return "مقال في المدونة";
  return "قيّمها كار";
}

export function getWhatsAppUrl(pathname: string): string {
  const source = getWhatsAppSourceLabel(pathname);
  const message =
    "السلام عليكم، عندي سيارة أبغى أبيعها. النوع والموديل: ... الحالة: ... المدينة: جدة [المصدر: " +
    source +
    "]";

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}
