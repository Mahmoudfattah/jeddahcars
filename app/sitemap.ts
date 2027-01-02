import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://qeemahcar.com";
  const lastModified = new Date();

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/isqat-markabat-jeddah`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tashleeh-jeddah`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/damaged-cars-jeddah`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/car-valuation-jeddah`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/rear-front-damaged-cars`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    // {
    //   url: `${baseUrl}/scrap-car-brands-jeddah`,
    //   lastModified,
    //   changeFrequency: "weekly",
    //   priority: 0.85,
    // },
    {
      url: `${baseUrl}/blog`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog/fast-damaged-car-valuation-jeddah`,
      lastModified: new Date("2026-11-21"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/sell-scrap-old-cars-jeddah`,
      lastModified: new Date("2026-11-24"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/isqat-markabat-jeddah-steps`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/sell-scrap-car-jeddah`,
      lastModified: new Date("2026-12-07"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/tashleeh-alkhamrah-jeddah`,
      lastModified: new Date("2026-12-14"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/makbas-industrial-city-jeddah`,
      lastModified: new Date("2026-12-14"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/tashleeh-south-jeddah`,
      lastModified: new Date("2026-12-24"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/car-valuation-guide-jeddah`,
      lastModified: new Date("2026-12-27"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/tashleeh-almahjar-jeddah`,
      lastModified: new Date("2026-12-28"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/sell-damaged-car-steps-jeddah`,
      lastModified: new Date("2026-12-29"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/sell-car-expired-registration-jeddah`,
      lastModified: new Date("2026-12-30"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/sell-total-loss-car-jeddah`,
      lastModified: new Date("2027-01-02"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
  ];
}
