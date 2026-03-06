import axios from "axios";
import { mockProducts } from "./products";
import type {ProductsResponse} from "./products";
import type {Product} from "../types";
import type {Category} from "../types/types.ts";

const USE_MOCK = false;

const api = axios.create({
    baseURL: "/api",
});

const delay = (ms: number): Promise<void> =>
    new Promise((resolve) => setTimeout(resolve, ms));

export const baseAPI = {
    getProducts: async (): Promise<Product[]> => {
        try {
            if (USE_MOCK) {
                await delay(800);
                return mockProducts;
            }

            const response = await api.get<ProductsResponse>("/Home/MainPage");


            return response.data.products.map((p:any) => ({
                id: p.id,
                name: p.name,
                price: p.price,
                category: p.category,
                imageUrl: p.img,
            }));
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.error("Ошибка API:", error.response?.data);
                throw new Error(
                    error.response?.data?.message || "Ошибка загрузки товаров"
                );
            }

            console.error("Неизвестная ошибка:", error);
            throw new Error("Что-то пошло не так");
        }
    },

    getCategories: async (): Promise<Category[]> => {

        try{
            const response = await api.get("/Home/GetCategories");
            console.log(response.data)

            return response.data.map((c: any) => ({
                id: c.Id,
                name: c.Name,
            }));
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.error("Ошибка API:", error.response?.data);
                throw new Error(
                    error.response?.data?.message || "Ошибка загрузки товаров"
                );
            }

            console.error("Неизвестная ошибка:", error);
            throw new Error("Что-то пошло не так");
        }
    }
    }



