import type { MetadataRoute } from "next";
import { routing } from "@/utils/routing";
import { siteUrl } from "@/utils/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: routing.locales.map((locale) => `/${locale}/cart`),
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
