import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartStore } from '../reducers/CartContext';
import CartTable from './CartTable';
import '../assets/css/Cart.css';  // 添加新的樣式表

const Cart: React.FC = () => {
    const { cart, dispatch } = useContext(CartStore);
    const navigate = useNavigate();

    // Calculate the subtotal
    const subtotal = cart.reduce((total, item) => {
        if (item.items && item.items.price) {  // 確保 book 和 price 都存在
            const price = parseFloat(item.items.price.replace('$', ''));
            return total + price * item.quantity;
        } else {
            console.warn(`Incomplete data for item: `, item);  // 警告缺失的數據
            return total;  // 保持總額不變
        }
    }, 0);

    // Count the total number of items
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

    // Handle the clear cart action
    const clearCart = () => {
        dispatch({ type: 'CLEAR' });
    };

    const handleQuantityChange = (itemId: number, newQuantity: number) => {
        if (newQuantity > 0) {
            dispatch({ type: 'UPDATE_QUANTITY', id: itemId, quantity: newQuantity });
        } else {
            dispatch({ type: 'REMOVE', id: itemId });
        }
    };

    // Handle continue shopping by navigating to last selected category
    const handleContinueShopping = () => {
        const lastCategory = localStorage.getItem('lastSelectedCategory') || 'default-category';
        navigate(`/categories/${lastCategory}`);
    };

    if (totalItems === 0) {
        return (
            <section className="checkout-cart-table-view">
                <div className="checkout-page-body-empty">
                    <div className="empty-cart-message">
                        <p style={{ color: "#c21111", fontStyle: "italic" }}>Your cart is empty. Please add items to your cart to proceed with checkout.</p>
                        <button className="continue-shopping-btn" onClick={handleContinueShopping}>Continue Shopping</button>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <div>
            <h1>Your Cart</h1>
            <p>Items in your cart: {totalItems}</p>
            <p>Subtotal: ${subtotal.toFixed(2)}</p>

            <CartTable items={cart} onQuantityChange={handleQuantityChange} />

            <div className="cart-buttons">
                {/* Button to clear the cart */}
                <button className="cart-button" style={{ maxWidth: '120px' }} onClick={clearCart}>Clear Cart</button>

                {/* Button to continue shopping */}
                <button
                    className="cart-button continue"
                    onClick={handleContinueShopping}
                >
                    Continue Shopping
                </button>

                {/* Button to proceed to checkout */}
                <Link to="/checkout">
                    <button className="cart-button proceed">Proceed to Checkout</button>
                </Link>
            </div>
        </div>
    );
};

export default Cart;
