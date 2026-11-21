import { MetadataRoute } from "next";
import { routing } from "@/utils/routing";
import { siteUrl } from "@/utils/site";
import { getProducts } from "@/requests/productService";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  const pages = ["", ...products.map((product) => `products/${product.id}`)];

  return pages.flatMap((page) => {
    const languages = {
      fa: `${siteUrl}/fa/${page}`,
      en: `${siteUrl}/en/${page}`,
    };

    return routing.locales.map((locale) => ({
      url: `${siteUrl}/${locale}/${page}`,
      alternates: { languages },
    }));
  });
}
