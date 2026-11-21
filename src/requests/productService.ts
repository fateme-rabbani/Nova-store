import { cacheLife } from "next/cache";
import type { Product } from "@/types/product";
import { axiosInstance } from "@/api/axiosInstance";

export async function getProducts(): Promise<Product[]> {
  "use cache";

  cacheLife("minutes");

  const response = await axiosInstance.get<Product[]>("/products");

  return response.data;
}

export async function getCategories(): Promise<string[]> {
  const response = await axiosInstance.get<string[]>("/products/categories");
  return response.data;
}

export async function getProduct(id: number): Promise<Product | null> {
  "use cache";

  cacheLife("minutes");

  try {
    const response = await axiosInstance.get<Product | null>(`/products/${id}`);
    return response.data || null;
  } catch (error) {
    return null;
  }
}
