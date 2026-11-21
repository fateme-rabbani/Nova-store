import ShoppingCart from "@/components/ShoppingCart";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({ locale, namespace: "Cart" });

  return { title: t("title"), robots: { index: false, follow: true } };
}

export default function CartPage() {
  return (
    <main>
      <ShoppingCart />
    </main>
  );
}
