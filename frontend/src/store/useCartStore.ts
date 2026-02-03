import { create } from 'zustand';
import api from '../services/api';
import type { Cart } from '../types';
import { toast } from 'react-toastify';

interface CartState {
    cart: Cart | null;
    isLoading: boolean;
    fetchCart: () => Promise<void>;
    addToCart: (productId: number, quantity?: number) => Promise<void>;
    updateItemQuantity: (itemId: number, quantity: number) => Promise<void>;
    removeFromCart: (itemId: number) => Promise<void>;
    clearCart: () => Promise<void>;
}

export const useCartStore = create<CartState>((set, get) => ({
    cart: null,
    isLoading: false,
    fetchCart: async () => {
        set({ isLoading: true });
        try {
            const response = await api.get<Cart>('cart/');
            set({ cart: response.data });
        } catch (error) {
            console.error('Failed to fetch cart:', error);
            // toast.error('Failed to load cart'); // Maybe too noisy on load
        } finally {
            set({ isLoading: false });
        }
    },
    addToCart: async (productId: number, quantity = 1) => {
        try {
            const response = await api.post<Cart>('cart/', { product_id: productId, quantity });
            set({ cart: response.data });
            toast.success('Product added to cart!');
        } catch (error) {
            console.error('Failed to add to cart:', error);
            toast.error('Failed to add product to cart.');
        }
    },
    updateItemQuantity: async (itemId: number, quantity: number) => {
        const previousCart = get().cart;
        if (!previousCart) return;

        // Optimistic update
        const updatedItems = previousCart.items.map(item =>
            item.id === itemId ? { ...item, quantity } : item
        );
        // Recalculate totals (approximate)
        const newTotalItems = updatedItems.reduce((sum, item) => sum + item.quantity, 0);
        const newTotalPrice = updatedItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

        set({ cart: { ...previousCart, items: updatedItems, total_items: newTotalItems, total_price: newTotalPrice } });

        try {
            const response = await api.put<Cart>(`cart/${itemId}/`, { quantity });
            set({ cart: response.data });
            toast.success('Cart updated');
        } catch (error) {
            console.error('Failed to update cart item:', error);
            set({ cart: previousCart });
            toast.error('Failed to update cart.');
        }
    },
    removeFromCart: async (itemId: number) => {
        const previousCart = get().cart;
        if (!previousCart) return;

        // Optimistic
        const updatedItems = previousCart.items.filter(item => item.id !== itemId);
        const newTotalItems = updatedItems.reduce((sum, item) => sum + item.quantity, 0);
        const newTotalPrice = updatedItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

        set({ cart: { ...previousCart, items: updatedItems, total_items: newTotalItems, total_price: newTotalPrice } });

        try {
            const response = await api.delete<Cart>(`cart/${itemId}/`);
            set({ cart: response.data });
            toast.info('Item removed from cart');
        } catch (error) {
            console.error('Failed to remove from cart:', error);
            set({ cart: previousCart });
            toast.error('Failed to remove item.');
        }
    },
    clearCart: async () => {
        const previousCart = get().cart;
        if (!previousCart) return;

        set({ cart: { ...previousCart, items: [], total_items: 0, total_price: 0 } });

        try {
            await api.delete('cart/'); // Assumes backend supports DELETE /api/cart/
            toast.success('Cart cleared');
        } catch (error) {
            console.error('Failed to clear cart:', error);
            set({ cart: previousCart });
            toast.error('Failed to clear cart');
        }
    },
}));
