import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Product } from "@/types";

const MAX_QTY = 10;

interface CartState {
  items: CartItem[];
  addItem: (product: Product, size: number) => void;
  removeItem: (productId: string, size: number) => void;
  updateQuantity: (productId: string, size: number, quantity: number) => void;
  clearCart: () => void;
}

// same shoe in a different size = separate cart line
const isLine = (i: CartItem, productId: string, size: number) =>
  i.product.id === productId && i.size === size;

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (product, size) =>
        set((s) => {
          const exists = s.items.some((i) => isLine(i, product.id, size));
          return {
            items: exists
              ? s.items.map((i) =>
                  isLine(i, product.id, size)
                    ? { ...i, quantity: Math.min(i.quantity + 1, MAX_QTY) }
                    : i)
              : [...s.items, { product, size, quantity: 1 }],
          };
        }),
      removeItem: (productId, size) =>
        set((s) => ({ items: s.items.filter((i) => !isLine(i, productId, size)) })),
      updateQuantity: (productId, size, quantity) =>
        set((s) => ({
          items:
            quantity < 1
              ? s.items.filter((i) => !isLine(i, productId, size))
              : s.items.map((i) =>
                  isLine(i, productId, size)
                    ? { ...i, quantity: Math.min(quantity, MAX_QTY) }
                    : i),
        })),
      clearCart: () => set({ items: [] }),
    }),
    { name: "nno-shoes-cart" } // cart survives page refresh
  )
);

export const selectItemCount = (s: CartState) =>
  s.items.reduce((n, i) => n + i.quantity, 0);
export const selectSubtotal = (s: CartState) =>
  s.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);