"use client";

import { useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { LayoutGrid, Laptop, Gem, Watch } from "lucide-react";
import type { getApiErrorKey } from "@/api/getApiErrorKey";
import type { Product } from "@/types/product";
import Button from "@/shared/Button";
import { useCatalogStore } from "@/storage/catalog";
import { ProductCategory, ProductSort } from "@/types/enums/product";
import { selectProducts } from "@/utils/products";
import {
  Container,
  Grid,
  Message,
  Categories,
  CategoryButton,
  Toolbar,
  SortControl,
} from "./styles";
import Dropdown from "@/shared/Dropdown";
import Pagination from "@/shared/Pagination";

const categories = [
  { value: ProductCategory.All, Icon: LayoutGrid },
  { value: ProductCategory.Electronics, Icon: Laptop },
  { value: ProductCategory.Jewelry, Icon: Gem },
  { value: ProductCategory.Accessories, Icon: Watch },
];

interface Props {
  products: Product[];
  error: ReturnType<typeof getApiErrorKey> | null;
  cards: { id: number; content: ReactNode }[];
}

export default function ProductList({ products, error, cards }: Props) {
  const t = useTranslations("Products");
  const { search, category, sort, page, setCategory, setSort, setPage } =
    useCatalogStore();
  const router = useRouter();
  const [loading, startTransition] = useTransition();
  const result = selectProducts(products, {
    search,
    category,
    sort,
    page,
  });

  function retry() {
    startTransition(() => {
      router.refresh();
    });
  }

  return (
    <Container>
      <h2>{t("title")}</h2>
      <Categories>
        {categories.map(({ value, Icon }) => (
          <CategoryButton
            key={value}
            type="button"
            $active={category === value}
            onClick={() => setCategory(value)}
          >
            <Icon size={20} />
            {t(`categories.${value}`)}
          </CategoryButton>
        ))}
      </Categories>
      <Toolbar>
        <span>
          {result.count} {t("product")}
        </span>
        <SortControl>
          <label htmlFor="product-sort">{t("sortLabel")}</label>
          <Dropdown
            id="product-sort"
            value={sort}
            options={Object.values(ProductSort).map((value) => ({
              value,
              label: t(`sort.${value}`),
            }))}
            onChange={(event) => setSort(event.target.value as ProductSort)}
          />
        </SortControl>
      </Toolbar>
      {loading ? (
        <Message role="status">{t("loading")}</Message>
      ) : error ? (
        <Message role="alert">
          <p>{t(`errors.${error}`)}</p>
          <Button onClick={retry}>{t("retry")}</Button>
        </Message>
      ) : result.items.length === 0 ? (
        <Message>{t("empty")}</Message>
      ) : (
        <Grid>
          {result.items.map(
            (product) => cards.find((card) => card.id === product.id)?.content,
          )}
        </Grid>
      )}
      {!loading && !error && (
        <Pagination
          currentPage={result.page}
          totalPages={result.totalPages}
          onPageChange={setPage}
          previousLabel={t("previous")}
          nextLabel={t("next")}
        />
      )}
    </Container>
  );
}
