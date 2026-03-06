import { useState } from "react";

export const useFilter = () => {
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

    const toggleCategory = (categoryName: string) => {
        setSelectedCategories(prev =>
            prev.includes(categoryName)
                ? prev.filter(c => c !== categoryName)
                : [...prev, categoryName]
        );
    };

    const clearFilter = () => setSelectedCategories([]);

    return {
        selectedCategories,
        toggleCategory,
        clearFilter,
    };
};