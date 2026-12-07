import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Product } from "@/types";

export const MAX_QTY = 10;

interface CartState {
  items: CartItem[];
  addItem: (product: Product, size: number) => void;
  removeItem: (productId: string, size: number) => void;
  updateQuantity: (productId: string, size: number, quantity: number) => void;
  clearCart: () => void;
}

// Same shoe in a different size = separate cart line
const isLine = (item: CartItem, productId: string, size: number) =>
  item.product.id === productId && item.size === size;

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      addItem: (product, size) =>
        set((state) => {
          const exists = state.items.some((i) => isLine(i, product.id, size));
          return {
            items: exists
              ? state.items.map((i) =>
                  isLine(i, product.id, size)
                    ? { ...i, quantity: Math.min(i.quantity + 1, MAX_QTY) }
                    : i
                )
              : [...state.items, { product, size, quantity: 1 }],
          };
        }),

      removeItem: (productId, size) =>
        set((state) => ({
          items: state.items.filter((i) => !isLine(i, productId, size)),
        })),

      updateQuantity: (productId, size, quantity) =>
        set((state) => ({
          items:
            quantity < 1
              ? state.items.filter((i) => !isLine(i, productId, size))
              : state.items.map((i) =>
                  isLine(i, productId, size)
                    ? { ...i, quantity: Math.min(quantity, MAX_QTY) }
                    : i
                ),
        })),

      clearCart: () => set({ items: [] }),
    }),
    { name: "nno-shoes-cart" } // localStorage key: cart survives refresh
  )
);

// Selectors return numbers, which is safe with Zustand v5
export const selectItemCount = (state: CartState) =>
  state.items.reduce((count, i) => count + i.quantity, 0);

export const selectSubtotal = (state: CartState) =>
  state.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

