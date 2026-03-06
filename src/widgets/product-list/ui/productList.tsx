import { useProducts } from "../../../entities/product/model/useProducts.ts";
import { useCart } from "../../../entities/cart/model/useCard.ts";
import { ProductCard } from "../../../entities/product/ui/ProductCard.tsx";
import { useFilter} from "../../../features/filter/model/useFilter.ts";
//import styles from "./productList.module.scss";

export const ProductList = () => {
    const { products, loading, error } = useProducts();
    const { addToCart } = useCart();
    const { selectedCategories } = useFilter(); // <-- фильтры

    if (loading) return <p>Загрузка...</p>;
    if (error) return <p>{error}</p>;

    // фильтруем товары по выбранным категориям
    const filteredProducts = products.filter(product =>
        selectedCategories.length === 0 || selectedCategories.includes(product.category)
    );

    return (
        <div>
            {filteredProducts.map(product => (
                <ProductCard
                    key={product.id}
                    product={product}
                    // @ts-ignore
                    onAddToCart={addToCart}
                />
            ))}
        </div>
    );
};

