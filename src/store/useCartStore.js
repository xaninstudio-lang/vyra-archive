import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set) => ({
      cart: [],
      isCartOpen: false,

      toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),

      addToCart: (product) => 
        set((state) => {
          // 1. UNIQUE IDENTIFIER: Check for both ID AND SIZE
          // This allows "Size M" and "Size L" of the same item to coexist in the cart
          const existingItem = state.cart.find(
            (item) => item.id === product.id && item.selectedSize === product.selectedSize
          );

          if (existingItem) {
            return {
              cart: state.cart.map((item) =>
                item.id === product.id && item.selectedSize === product.selectedSize
                  ? { ...item, quantity: item.quantity + product.quantity } // 2. USE PASSED QUANTITY
                  : item
              ),
              isCartOpen: true,
            };
          }

          // 3. INITIAL ADD: Ensure it respects the quantity selected on ProductPage
          return { 
            cart: [...state.cart, { ...product }], 
            isCartOpen: true 
          };
        }),

      // Updated to remove based on specific ID + Size combination
      removeFromCart: (id, size) =>
        set((state) => ({
          cart: state.cart.filter((item) => !(item.id === id && item.selectedSize === size)),
        })),

      clearCart: () => set({ cart: [] }),
    }),
    {
      name: 'vyra-arsenal-storage',
    }
  )
);