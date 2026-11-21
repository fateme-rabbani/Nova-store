import { useTranslations } from "next-intl";
import { Container, Message } from "@/components/Products/styles";

export default function Loading() {
  const t = useTranslations("Products");
  return (
    <Container>
      <Message>{t("loading")}</Message>
    </Container>
  );
}
