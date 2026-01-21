"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import toast from 'react-hot-toast';
import { cartService } from '@/services/cartService';

export interface CartItem {
    id: string;
    cartItemId?: string;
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
    removeFromCart: (id: string) => void;
    clearCart: () => void;
    cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);

    useEffect(() => {
        loadCart();
    }, []);

    const loadCart = async () => {
        try {
            const response = await cartService.getCart();
            if (response.success && response.data) {
                // Map backend items to frontend CartItem interface
                // We store the cart item ID as a hidden property if possible, or assume listing ID mapping
                // But backend cartController remove uses cart ITEM ID.
                // Let's verify backend output. getCart populates items.listing. The array elements are { _id: "cartItemId", listing: { ... }, quantity: ... }
                // So the item object has `_id`. That is the cart item ID.
                // We should store THAT as the ID for removal.
                // But frontend uses `id` for Listing ID in addToCart.
                // This is a conflict. 
                // Let's accept that `id` in CartItem represents Listing ID (for navigation/display)
                // and add `cartItemId` for removal.

                const cartItems = response.data.items.map((item: any) => ({
                    id: item.listing._id, // Listing ID
                    cartItemId: item._id, // Cart Item ID (New field)
                    name: `${item.listing.variety || ''} ${item.listing.commodity}`,
                    price: item.listing.pricePerUnit,
                    quantity: item.quantity || 1, // Default to 1 if not present
                    image: item.listing.images?.[0] || '',
                    seller: item.listing.farmer?.name || '',
                    location: item.listing.location || ''
                }));
                setItems(cartItems);
            }
        } catch (error) {
            console.error("Failed to load cart", error);
        }
    };

    const addToCart = async (newItem: CartItem) => {
        try {
            if (!newItem.id) {
                toast.error("Invalid item ID");
                return;
            }
            toast.loading("Adding to cart...");
            // API expects Listing ID
            const response = await cartService.addToCart(newItem.id, newItem.quantity);
            if (response.success) {
                toast.dismiss();
                toast.success(`Added ${newItem.name} to cart`);
                loadCart();
            }
        } catch (error: any) {
            toast.dismiss();
            toast.error(error.message || "Failed to add to cart");
        }
    };

    const removeFromCart = async (id: string) => {
        try {
            // id passed here is Listing ID (from UI).
            // We need to find the cart item that matches this Listing ID to get its cartItemId.
            const itemToRemove = items.find(item => item.id === id);

            if (!itemToRemove || !itemToRemove.cartItemId) {
                console.error("Cart item not found or missing ID");
                // Fallback: try to remove by the ID passed, in case it WAS the cart item ID? 
                // No, UI passes listing ID.
                // If we can't find it locally, we can't remove it by ID.
                return;
            }

            toast.loading("Removing...");
            const response = await cartService.removeFromCart(itemToRemove.cartItemId);
            if (response.success) {
                toast.dismiss();
                toast.success("Removed from cart");
                loadCart();
            }
        } catch (error: any) {
            toast.dismiss();
            toast.error(error.message || "Failed to remove");
        }
    };

    const clearCart = async () => {
        try {
            await cartService.clearCart();
            setItems([]);
            toast.success('Cart cleared');
        } catch (error) {
            console.error(error);
        }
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
