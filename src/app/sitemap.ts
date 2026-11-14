import type { MetadataRoute } from "next";
import { routing } from "@/utils/routing";
import { siteUrl } from "@/utils/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [""];

  return pages.flatMap((page) => {
    const languages = Object.fromEntries(
      routing.locales.map((locale) => [locale, `${siteUrl}/${locale}${page}`]),
    );

    return routing.locales.map((locale) => ({
      url: `${siteUrl}/${locale}/${page}`,
      alternates: { languages },
    }));
  });
}
