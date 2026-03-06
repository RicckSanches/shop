// entities/product/model/useProduct.ts

import { useEffect, useState } from "react";
import type{ Product} from "../../../shared/types";
import { baseAPI} from "../../../shared/api/baseAPI.ts";

export const useProduct = (id: number) => {
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadProducts = async () => {
            setLoading(true);
            setError(null);

            try {
                const product = await baseAPI.getProducts();
                const found = product.find((p) => p.id === id);

                if (!found) {
                   throw new Error("Товар не найден");
                }

                setProduct(found);
            } catch (err) {
                setError("Ошибка загрузки товара");
            } finally {
                setLoading(false);
            }
        };

        loadProducts().catch(console.error);
    }, [id]);

    return { product, loading, error };
};