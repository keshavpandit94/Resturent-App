import React, { createContext, useContext, useState } from 'react';

export type OrderType = 'active' | 'past';

export interface OrderItem {
    id: string;
    status: string;
    date: string;
    items: string;
    total: number;
    type: OrderType;
}

interface OrderContextType {
    orders: OrderItem[];
    addOrder: (order: Omit<OrderItem, 'id' | 'date' | 'status' | 'type'>) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [orders, setOrders] = useState<OrderItem[]>([
        // Let's keep a couple of mock "past" orders so the list isn't totally empty!
        { id: '#ORD-8801', status: 'Delivered', date: 'Mar 18, 7:00 PM', items: '1x Family Pizza Combo', total: 45.00, type: 'past' },
        { id: '#ORD-8755', status: 'Cancelled', date: 'Mar 15, 1:15 PM', items: '2x Caesar Salad', total: 12.50, type: 'past' },
    ]);

    const addOrder = (orderData: Omit<OrderItem, 'id' | 'date' | 'status' | 'type'>) => {
        const newOrder: OrderItem = {
            id: `#ORD-${Math.floor(1000 + Math.random() * 9000)}`, // Generates a random 4-digit ID
            status: 'Preparing', // New orders start as preparing
            date: new Date().toLocaleString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true, month: 'short', day: 'numeric' }),
            type: 'active', // Automatically goes to the Active tab
            ...orderData,
        };
        
        // Add the new order to the TOP of the list
        setOrders(prevOrders => [newOrder, ...prevOrders]); 
    };

    return (
        <OrderContext.Provider value={{ orders, addOrder }}>
            {children}
        </OrderContext.Provider>
    );
};

export const useOrders = () => {
    const context = useContext(OrderContext);
    if (context === undefined) {
        throw new Error('useOrders must be used within an OrderProvider');
    }
    return context;
};