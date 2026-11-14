import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import Slider from "@/shared/Slider";
import Products from "@/components/Products";
import { Container, Message } from "@/components/Products/styles";
import desktopBanner from "@/assets/Images/Headdesk.png";
import mobileBanner from "@/assets/Images/Headphones.png";

const image = {
  desktop: desktopBanner,
  mobile: mobileBanner,
};

export default async function Home() {
  const t = await getTranslations("Products");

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
