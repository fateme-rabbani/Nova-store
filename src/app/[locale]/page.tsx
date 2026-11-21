import { Suspense } from "react";
import { useTranslations } from "next-intl";
import Slider from "@/shared/Slider";
import Products from "@/components/Products";
import { Container, Message } from "@/components/Products/styles";
import desktopBanner from "@/assets/Images/Headdesk.png";
import mobileBanner from "@/assets/Images/Headphones.png";
import type { Metadata } from "next";
import { siteUrl } from "@/utils/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    alternates: {
      canonical: `${siteUrl}/${locale}`,
      languages: {
        fa: `${siteUrl}/fa`,
        en: `${siteUrl}/en`,
      },
    },
  };
}

const image = {
  desktop: desktopBanner,
  mobile: mobileBanner,
};

export default function Home() {
  const t = useTranslations("Products");

  return (
    <main>
      <Slider images={[image, image, image]} />

      <Suspense
        fallback={
          <Container>
            <Message role="status">{t("loading")}</Message>
          </Container>
        }
      >
        <Products />
      </Suspense>
    </main>
  );
}
