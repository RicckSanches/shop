import type { Product } from "../../../shared/types";
import styles from './ProductCard.module.scss';

interface ProductCardProps {
    product: Product;
    onAddToCard: () => void;
}

export const ProductCard = ({ product, onAddToCard }: ProductCardProps) => {
    // Функция для безопасного получения src картинки
    const getImgSrc = (url: string | undefined) => {
        if (!url) return "/placeholder.png"; // Фолбэк, если картинки нет
        if (url.startsWith("data:")) return url; // Уже Base64
        if (url.startsWith("http")) return url; // Обычная ссылка
        return `data:image/png;base64,${url}`; // Base64 без префикса
    };

    const imgSrc = getImgSrc(product.imageUrl);


    return (
        <div className={styles.card}>
            <picture>
                <img
                    src={imgSrc}
                    alt={product.name}
                    width={200}
                    height={200}
                    loading="lazy"
                />
            </picture>

            <h3>{product.name}</h3>
            <p>{product.price} ₽</p>
            <p>{product.category}</p>

            <button className={styles.button} onClick={onAddToCard}>
                Добавить в корзину
            </button>

        </div>
    );
};