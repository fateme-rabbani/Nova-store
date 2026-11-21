import { getProducts } from "@/requests/productService";
import ProductList from "./ProductList";
import ProductCard from "@/components/ProductCard";

export default async function Products() {
  const products = await getProducts();

  const cards = products.map((product) => ({
    id: product.id,
    content: <ProductCard key={product.id} product={product} />,
  }));

  return <ProductList products={products} cards={cards} />;
}
