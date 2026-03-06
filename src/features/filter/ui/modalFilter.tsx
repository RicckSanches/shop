import React from "react";
import Back from '../../../shared/assets/icons/back.svg?react';
import styles from './filterModal.module.scss';
import { useFilter } from "../model/useFilter.ts";
import { useCategories } from "../model/useCategory.ts";

interface FilterModalProps {
    isOpen: boolean;
    onClose: () => void;
    onApply?: () => void;
}

export const FilterModal: React.FC<FilterModalProps> = ({
                                                            isOpen,
                                                            onClose,
                                                            onApply,
                                                        }) => {
    if (!isOpen) return null;

    const { selectedCategories, toggleCategory  } = useFilter();
    const categories = useCategories() ?? [];
    console.log("FIRST CATEGORY:", categories[0]);

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <header className={styles.header}>
                    <button onClick={onClose}><Back /></button>
                    <h2>Фильтры</h2>
                </header>

                <div className={styles.content}>
                    {categories.map((c: any) => (
                        <label key={c.id} className={styles.category}>
                            <input
                                type="checkbox"
                                checked={selectedCategories.includes(c.name)}
                                onChange={() => toggleCategory(c.name)}
                            />
                            <span>{c.name ?? 'Без названия'}</span>
                        </label>
                    ))}
                </div>

                <button className={styles.applyButton}
                        onClick={() => {
                        onApply?.();
                        onClose();
                }}>
                    Применить фильтры
                </button>
            </div>
        </div>
    );
};