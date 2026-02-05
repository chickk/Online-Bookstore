import React, { createContext, useState, useEffect, ReactNode } from 'react';
import axios from 'axios';

// 創建 CategoryContext，預設值為空陣列
export const Category = createContext([]);

interface CategoryProviderProps {
    children: ReactNode;  // 定義 children 的類型
}

export const CategoryContext = ({ children }: CategoryProviderProps) => {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        axios.get('http://webdev.cs.vt.edu:8080/ChiaYuBookstoreReactTransact/api/categories')
            .then((result) => setCategories(result.data))
            .catch(console.error);
    }, []);

    return (
        <Category.Provider value={categories}>
            {children}
        </Category.Provider>
    );
};