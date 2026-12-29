import { fetchJson } from "@/api/client";

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
  thumbnail: string;
  images: string[];
  brand?: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface GetProductsParams {
  limit?: number;
  skip?: number;
  query?: string;
  signal?: AbortSignal;
}

export function fetchProducts({
  limit = 10,
  skip = 0,
  query = "",
  signal,
}: GetProductsParams = {}) {
  const searchQuery = query.trim();
  const params = [`limit=${limit}`, `skip=${skip}`];

  if (searchQuery) {
    params.push(`q=${encodeURIComponent(searchQuery)}`);
  }

  const path = searchQuery ? "/products/search" : "/products";

  return fetchJson<ProductsResponse>(`${path}?${params.join("&")}`, {
    signal,
  });
}

export function fetchProduct(id: number | string, signal?: AbortSignal) {
  return fetchJson<Product>(`/products/${id}`, { signal });
}
