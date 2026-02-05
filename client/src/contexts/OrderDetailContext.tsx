// OrderDetailContext.tsx
import React, { createContext, useReducer, ReactNode } from "react";
import { OrderDetails } from "../types";

const defaultState: OrderDetails | null = null;

const CLEAR = "CLEAR";
const UPDATE = "UPDATE";

type Action =
    | { type: typeof CLEAR }
    | { type: typeof UPDATE; payload: OrderDetails };

// Reducer
const orderDetailsReducer = (state: OrderDetails | null, action: Action): OrderDetails | null => {
    switch (action.type) {
        case CLEAR:
            return null;
        case UPDATE:
            return { ...action.payload };
        default:
            return state;
    }
};

interface OrderDetailsContextValue {
    orderDetails: OrderDetails | null;
    dispatch: React.Dispatch<Action>;
}

const OrderDetailsStore = createContext<OrderDetailsContextValue>({
    orderDetails: defaultState,
    dispatch: () => null
});

interface ProviderProps {
    children: ReactNode;
}

export const OrderDetailsProvider: React.FC<ProviderProps> = ({ children }) => {
    const [orderDetails, dispatch] = useReducer(orderDetailsReducer, defaultState);

    return (
        <OrderDetailsStore.Provider value={{ orderDetails, dispatch }}>
            {children}
        </OrderDetailsStore.Provider>
    );
};

export { OrderDetailsStore };