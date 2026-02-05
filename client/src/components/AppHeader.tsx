import HeaderDropdown from './HeaderDropdown';
import '../assets/css/global.css';
import '../assets/css/AppHeader.css';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faShoppingCart, faUser } from '@fortawesome/free-solid-svg-icons';
import { Category } from '../contexts/CategoryContext';
import { CartStore } from '../reducers/CartContext'; // 导入购物车上下文
import React, { useContext } from 'react';

function AppHeader() {
    const categories = useContext(Category);
    const { cart } = useContext(CartStore); // 获取购物车的状态

    // 计算购物车中的总数量
    const cartQuantity = cart.reduce((total, item) => total + item.quantity, 0);

    return (
        <header className="container">
            <section className="title-and-search-bar">
                <form className="search-form" action="">
                    <input type="text" className="search-bar" placeholder="Search For Your Bookish True Love..." /><br />
                    <button type="submit" className="button-search-button">
                        <FontAwesomeIcon icon={faSearch} />
                    </button>
                </form>
            </section>
            <section className="center-container">
                <Link to="/">
                    <img
                        src={require('../assets/images/site/bookstore-logo.png')}
                        alt="The Book Oasis Bookstore Logo"
                        width="120px"
                        height="auto"
                        style={{ marginRight: '40px', cursor: "pointer" }}
                    />
                </Link>
            </section>
            <section className="right-container">
                <HeaderDropdown categories={categories} />
                <Link to="/cart">
                    <button className="button-cart">
                        <FontAwesomeIcon icon={faShoppingCart} />
                        <span className="cart-count">{cartQuantity}</span> {/* 显示购物车数量 */}
                    </button>
                </Link>
                <button className="button-login">login&nbsp;
                    <FontAwesomeIcon icon={faUser} />
                </button>
            </section>
        </header>
    );
}

export default AppHeader;
