"use client";

import { createContext, useContext, useState, ReactNode } from 'react';
import toast from 'react-hot-toast';

export interface CartItem {
    id: number;
    name: string;
    price: string;
    quantity: number;
    image: string;
    seller: string;
    location: string;
}

interface CartContextType {
    items: CartItem[];
    addToCart: (item: CartItem) => void;
    removeFromCart: (id: number) => void;
    clearCart: () => void;
    cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);

    const addToCart = (newItem: CartItem) => {
        setItems(currentItems => {
            const existingItem = currentItems.find(item => item.id === newItem.id);
            if (existingItem) {
                toast.success(`Updated quantity for ${newItem.name}`);
                return currentItems.map(item =>
                    item.id === newItem.id
                        ? { ...item, quantity: item.quantity + newItem.quantity }
                        : item
                );
            }
            toast.success(`Added ${newItem.name} to cart`);
            return [...currentItems, newItem];
        });
    };

    const removeFromCart = (id: number) => {
        setItems(currentItems => currentItems.filter(item => item.id !== id));
        toast.success('Removed from cart');
    };

    const clearCart = () => {
        setItems([]);
        toast.success('Cart cleared');
    };

    return (
        <CartContext.Provider value={{ items, addToCart, removeFromCart, clearCart, cartCount: items.length }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
