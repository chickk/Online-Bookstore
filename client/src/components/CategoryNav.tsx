import '../assets/css/CategoryNav.css';
import '../assets/css/global.css';
import { Link } from 'react-router-dom';
import React, { useState, useEffect } from 'react';

interface Category {
    id: number;
    name: string;
}

interface CategoryNavProps {
    categories: Category[];
}

const CategoryNav: React.FC<CategoryNavProps> = ({ categories }) => {
    const [selectedCategory, setSelectedCategory] = useState<string | null>(
        localStorage.getItem('lastSelectedCategory')
    );

    useEffect(() => {
        const handleStorageChange = (event: StorageEvent) => {
            if (event.key === 'lastSelectedCategory') {
                setSelectedCategory(event.newValue);
            }
        };

        // 监听 localStorage 变化
        window.addEventListener('storage', handleStorageChange);

        // 创建一个自定义函数来更新状态
        const updateSelectedCategory = () => {
            const lastSelectedCategory = localStorage.getItem('lastSelectedCategory');
            if (lastSelectedCategory) {
                setSelectedCategory(lastSelectedCategory);
            }
        };

        // 监听自定义事件
        window.addEventListener('categoryChanged', updateSelectedCategory);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
            window.removeEventListener('categoryChanged', updateSelectedCategory);
        };
    }, []);

    const handleCategoryClick = (categoryName: string) => {
        // 更新 localStorage
        localStorage.setItem('lastSelectedCategory', categoryName);

        // 更新本地状态
        setSelectedCategory(categoryName);

        // 触发 storage 事件
        window.dispatchEvent(new Event('storage'));

        // 触发自定义事件
        window.dispatchEvent(new Event('categoryChanged'));
    };

    return (
        <nav className="category-nav">
            <ul className="category-buttons">
                {categories.map((category) => (
                    <li key={`category-nav-${category.id}`}>
                        <Link
                            to={`/categories/${category.name}`}
                            className={selectedCategory === category.name ? 'button selected-category-button' : 'button unselected-category-button'}
                            onClick={() => handleCategoryClick(category.name)}
                        >
                            {category.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default CategoryNav;