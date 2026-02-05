import React, { useState } from 'react';
import '../assets/css/global.css';
import '../assets/css/HeaderDropdown.css';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';

interface Category {
    id: number;
    name: string;
}

interface HeaderDropdownProps {
    categories: Category[];
}

const HeaderDropdown: React.FC<HeaderDropdownProps> = ({ categories }) => {
    const handleCategoryClick = (categoryName: string) => {
        // 保存选择的分类到 localStorage
        localStorage.setItem('lastSelectedCategory', categoryName);

        // 触发 storage 事件
        window.dispatchEvent(new Event('storage'));

        // 触发自定义事件
        window.dispatchEvent(new Event('categoryChanged'));
    };

    return (
        <div className="header-dropdown">
            <button className="button categories-button">
                Categories&nbsp;
                <FontAwesomeIcon icon={faChevronDown} style={{ fontSize: '20px' }} />
            </button>

            <ul className="dropdown-menu">
                {categories.map((item) => (
                    <li key={`header-dropdown-${item.id}`}>
                        <Link
                            to={`/categories/${item.name}`}
                            onClick={() => handleCategoryClick(item.name)}
                        >
                            {item.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default HeaderDropdown;
