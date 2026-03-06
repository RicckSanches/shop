// shared/api/products.ts
import type { Product } from "../types";

export const Categories = ["Категория 1", "Категория 2", "Категория 3", "Категория 4"];

export interface ProductsResponse {
    userId: number | null;
    products: Product[];
    currentPage: number;
    totalPages: number;
    search: string | null;
    currentCategory: string | null;
}

export const mockProducts: Product[] = Array.from({ length: 120 }, (_, i) => ({
    id: i + 1,
    name: `Product ${i + 1}`,
    price: 500 + i * 10,
    category: Categories[i % Categories.length], // распределяем по 4 категориям
    imageUrl: "https://via.placeholder.com/200",
}));