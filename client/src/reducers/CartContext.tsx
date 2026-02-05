import { createContext, Dispatch, useReducer, ReactNode, useEffect } from "react";
import { cartReducer } from "../reducers/CartReducer";
import { ShoppingCartItem } from "../types";

// 存儲購物車的本地存儲 key
const storageKey = 'cart';

// 初始狀態設置為空購物車
const initialCartState: ShoppingCartItem[] = [];

// 創建購物車上下文
export const CartStore = createContext<{
    cart: ShoppingCartItem[];
    dispatch: Dispatch<any>;
}>({
    cart: initialCartState,
    dispatch: () => null
});

CartStore.displayName = 'CartContext';

// 購物車提供者組件
export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    // 從 localStorage 中初始化購物車狀態
    const [cart, dispatch] = useReducer(cartReducer, initialCartState, () => {
        try {
            const storedCart = localStorage.getItem(storageKey);
            if (storedCart) {
                const parsedCart = JSON.parse(storedCart);
                // 過濾掉不完整的項目
                return parsedCart.filter((item: ShoppingCartItem) =>
                    item.items && item.items.price
                );
            }
            return initialCartState;
        } catch (error) {
            console.error("Error loading cart from localStorage", error);
            return initialCartState;
        }
    });

    // 當購物車狀態改變時，將購物車保存到 localStorage
    useEffect(() => {
        try {
            localStorage.setItem(storageKey, JSON.stringify(cart));
        } catch (error) {
            console.error("Error saving cart to localStorage", error);
        }
    }, [cart]); // 監聽 cart 的變化

    return (
        <CartStore.Provider value={{ cart, dispatch }}>
            {children}
        </CartStore.Provider>
    );
};
