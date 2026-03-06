import type {Category} from "../../../shared/types/types.ts";
import {useEffect, useState} from "react";
import {baseAPI} from "../../../shared/api/baseAPI.ts";



export const useCategories = ():Category[] => {
    const [categories, setCategories] = useState<Category[]>([]);


    useEffect(() => {
        const load = async () => {
            const data = await baseAPI.getCategories();

            console.log("TYPE OF DATA:", typeof data);
            console.log("IS ARRAY:", Array.isArray(data));
            console.log("DATA LENGTH:", data?.length);

            setCategories(data);
        };

        void load();
    }, []);


    return categories;
            


}