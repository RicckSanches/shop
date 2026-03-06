// entities/cart/model/useCart.ts

import { useState, useEffect } from "react";
import type { Product } from "../../../shared/types";  // Пример пути, поменяй под свою структуру

interface CartItem extends Product {
    quantity: number;
}

export const useCart = () => {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadCart = () => {
            // Тут можно заменить на запрос к API, если база работает
            const savedCart = localStorage.getItem("cart");
            if (savedCart) {
                setCart(JSON.parse(savedCart));
            }
        };

        loadCart();
    }, []);

    const saveCart = (updatedCart: CartItem[]) => {
        localStorage.setItem("cart", JSON.stringify(updatedCart));
        setCart(updatedCart);
    };

    const addToCart = (product: Product) => {
        setLoading(true);
        setError(null);

        try {
            const existingItem = cart.find((item) => item.id === product.id);

            if (existingItem) {
                existingItem.quantity += 1;
                saveCart([...cart]);
            } else {
                saveCart([...cart, { ...product, quantity: 1 }]);
            }
        } catch (err) {
            setError("Ошибка при добавлении товара в корзину");
        } finally {
            setLoading(false);
        }
    };

    const removeFromCart = (productId: number) => {
        setLoading(true);
        setError(null);

        try {
            const updatedCart = cart.filter((item) => item.id !== productId);
            saveCart(updatedCart);
        } catch (err) {
            setError("Ошибка при удалении товара из корзины");
        } finally {
            setLoading(false);
        }
    };

    const clearCart = () => {
        saveCart([]);
    };

    return {
        cart,
        loading,
        error,
        addToCart,
        removeFromCart,
        clearCart,
    };
};