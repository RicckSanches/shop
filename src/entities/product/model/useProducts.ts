import { useEffect, useState } from "react";
import type{ Product} from "../../../shared/types";
import { baseAPI} from "../../../shared/api/baseAPI.ts";


export const useProducts = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadProducts = async () => {
            setLoading(true);
            setError(null);

            try {
                const data = await baseAPI.getProducts();
                setProducts(data);
            } catch {
                setError("Ошибка загрузки товаров");
            } finally {
                setLoading(false);
            }
        };

        loadProducts().catch(console.error);
    }, []);

    return { products, loading, error };
};