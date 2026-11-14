import { getProducts } from "@/requests/productService";
import { getApiErrorKey } from "@/api/getApiErrorKey";
import type { Product } from "@/types/product";
import ProductList from "./ProductList";
import ProductCard from "@/components/ProductCard";

export default async function Products() {
  let products: Product[] = [];
  let error: ReturnType<typeof getApiErrorKey> | null = null;

  try {
    products = await getProducts();
  } catch (cause) {
    error = getApiErrorKey(cause);
  }

  const cards = products.map((product) => ({
    id: product.id,
    content: <ProductCard key={product.id} product={product} />,
  }));

  return <ProductList products={products} error={error} cards={cards} />;
}
