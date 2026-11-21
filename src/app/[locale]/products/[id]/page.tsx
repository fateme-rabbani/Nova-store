import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { getProduct } from "@/requests/productService";
import AddToCartButton from "@/components/ProductCard/AddToCartButton";
import { Container, Picture, Info } from "@/components/ProductDetails/styles";
import { siteUrl } from "@/utils/site";

type Props = { params: Promise<{ locale: string; id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, id } = await params;

  const product = await getProduct(Number(id));

  if (!product) notFound();

  return {
    title: product.title,
    description: product.description,
    alternates: {
      canonical: `${siteUrl}/${locale}/products/${id}`,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { locale, id } = await params;

  const product = await getProduct(Number(id));

  if (!product) notFound();

  const t = await getTranslations({ locale, namespace: "Products" });

  return (
    <main>
      <Container>
        <Picture>
          <Image src={product.image} alt={product.title} fill />
        </Picture>
        <Info>
          <Link href={`/${locale}`}>{t("back")}</Link>
          <h1 dir="auto">{product.title}</h1>
          <p dir="auto">{product.description}</p>
          <p>
            {product.price} {t("currency")}
          </p>
          <AddToCartButton product={product} />
        </Info>
      </Container>
    </main>
  );
}
