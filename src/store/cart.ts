import { create } from 'zustand';
import type { CartItem, Product, ProductColor } from '../types';

type CartStore = {
  items: CartItem[];
  isOpen: boolean;
  lastAddedId?: string;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, size: string, color: ProductColor) => void;
  increment: (key: string) => void;
  decrement: (key: string) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
};

export const getItemKey = (item: Pick<CartItem, 'product' | 'size' | 'color'>) =>
  `${item.product.id}-${item.size}-${item.color}`;

export const useCartStore = create<CartStore>((set) => ({
  items: [],
  isOpen: false,
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  addItem: (product, size, color) =>
    set((state) => {
      const key = `${product.id}-${size}-${color}`;
      const existing = state.items.find((item) => getItemKey(item) === key);

      return {
        isOpen: true,
        lastAddedId: product.id,
        items: existing
          ? state.items.map((item) =>
              getItemKey(item) === key ? { ...item, quantity: item.quantity + 1 } : item,
            )
          : [...state.items, { product, size, color, quantity: 1 }],
      };
    }),
  increment: (key) =>
    set((state) => ({
      items: state.items.map((item) =>
        getItemKey(item) === key ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    })),
  decrement: (key) =>
    set((state) => ({
      items: state.items
        .map((item) =>
          getItemKey(item) === key ? { ...item, quantity: Math.max(0, item.quantity - 1) } : item,
        )
        .filter((item) => item.quantity > 0),
    })),
  removeItem: (key) =>
    set((state) => ({
      items: state.items.filter((item) => getItemKey(item) !== key),
    })),
  clearCart: () => set({ items: [], lastAddedId: undefined }),
}));
