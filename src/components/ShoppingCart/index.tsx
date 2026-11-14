"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useCartStore } from "@/storage/cart";
import Button from "@/shared/Button";
import {
  Container,
  Header,
  Content,
  List,
  Card,
  ImageBox,
  Info,
  Buttons,
  TotalBox,
  EmptyBox,
} from "./styles";

export default function ShoppingCart() {
  const t = useTranslations("Cart");
  const locale = useLocale();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    useCartStore.persist.rehydrate();

    if (useCartStore.persist.hasHydrated()) {
      setLoading(false);
    }
  }, []);

  const { items, setQuantity, removeItem, clearCart } = useCartStore();
  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Container>
      <Header>
        <h1>{t("title")}</h1>
        {!loading && items.length > 0 && (
          <Button
            variant="secondary"
            onClick={clearCart}
            rightIcon={<Trash2 size={18} />}
          >
            {t("clear")}
          </Button>
        )}
      </Header>
      {loading ? (
        <EmptyBox role="status">{t("loading")}</EmptyBox>
      ) : items.length === 0 ? (
        <EmptyBox>
          <p>{t("empty")}</p>
          <Link href={`/${locale}`}>{t("continueShopping")}</Link>
        </EmptyBox>
      ) : (
        <Content>
          <List>
            {items.map(({ product, quantity }) => (
              <Card key={product.id}>
                <ImageBox>
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="96px"
                  />
                </ImageBox>
                <Info>
                  <h2 dir="auto">{product.title}</h2>
                  <p>
                    {t("unitPrice")}: {product.price}
                  </p>
                  <Buttons>
                    <Button
                      variant="secondary"
                      type="button"
                      title={t("decrease")}
                      disabled={quantity === 1}
                      onClick={() => setQuantity(product.id, quantity - 1)}
                    >
                      <Minus size={16} />
                    </Button>
                    <span>{quantity}</span>
                    <Button
                      variant="secondary"
                      type="button"
                      title={t("increase")}
                      onClick={() => setQuantity(product.id, quantity + 1)}
                    >
                      <Plus size={16} />
                    </Button>
                    <Button
                      variant="secondary"
                      type="button"
                      title={t("remove")}
                      onClick={() => removeItem(product.id)}
                    >
                      <Trash2 size={18} />
                    </Button>
                  </Buttons>
                  <span>
                    {t("subtotal")}: {product.price * quantity}
                  </span>
                </Info>
              </Card>
            ))}
          </List>
          <TotalBox>
            <h2>{t("summary")}</h2>
            <p>
              <span>{t("count")}</span>
              <span>{count}</span>
            </p>
            <p>
              <span>{t("total")}</span>
              <span>{total}</span>
            </p>
          </TotalBox>
        </Content>
      )}
    </Container>
  );
}
