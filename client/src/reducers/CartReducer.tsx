import {ShoppingCartItem, BookItem} from "../types";

export const CartTypes = {
    ADD: 'ADD',
    REMOVE: 'REMOVE',
    CLEAR:'CLEAR',
    UPDATE_QUANTITY: 'UPDATE_QUANTITY',
};

type AppActions = {
    id: number;
    type: 'ADD' | 'REMOVE'  | 'CLEAR' | 'UPDATE_QUANTITY';
    item: BookItem;
    quantity: number;
}

export const cartReducer = (state:ShoppingCartItem[], action:AppActions) => {
    switch (action.type) {
        case CartTypes.ADD: {
            const existingItem = state.find(item => item.id === action.id);
            if (existingItem) {
                return state.map(item =>
                    item.id === action.id
                        ? {...item, quantity: item.quantity + 1}
                        : item
                );
            } else {
                return [
                    ...state,
                    {id: action.id, items: action.item, quantity: 1}
                ];
            }
        }
        case CartTypes.REMOVE: {
            const existingItem = state.find(item => item.id === action.id);
            if (existingItem) {
                if (existingItem.quantity > 1) {
                    // 減少數量，但不移除商品
                    return state.map(item =>
                        item.id === action.id
                            ? {...item, quantity: item.quantity - 1}
                            : item
                    );
                } else {
                    // 如果商品數量為 1，則直接移除
                    return state.filter(item => item.id !== action.id);
                }
            }
            return state;
        }
        case CartTypes.CLEAR:
            return [];    // will be defined in Project 7
        case CartTypes.UPDATE_QUANTITY: {   // 更新商品數量的邏輯
            const existingItem = state.find(item => item.id === action.id);
            if (existingItem) {
                return state.map(item =>
                    item.id === action.id
                        ? { ...item, quantity: action.quantity } // 更新數量
                        : item
                );
            }
            return state;
        }
        default:
            throw new Error(`Invalid action type: ${action.type}`);
    }
};