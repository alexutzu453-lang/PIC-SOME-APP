import { create } from 'zustand';
import { Product, CartItem } from '../types';

interface StoreState {
  cartItems: CartItem[];
  favorites: string[]; // Reține ID-urile produselor favorite
  addToCart: (product: Product) => void;
  removeFromCart: (cartItemId: string) => void; // Șterge o singură instanță
  clearCart: () => void;
  toggleFavorite: (productId: string) => void;
}

export const useStore = create<StoreState>((set) => ({
  cartItems: [],
  favorites: [],

  addToCart: (product) =>
    set((state) => ({
      cartItems: [
        ...state.cartItems,
        { ...product, cartItemId: crypto.randomUUID() }, // Generăm ID unic pentru fiecare obiect din coș
      ],
    })),

  removeFromCart: (cartItemId) =>
    set((state) => ({
      // Filtrează strict după cartItemId. Dacă ai 2 produse la fel, doar cel pe care ai apăsat se va șterge
      cartItems: state.cartItems.filter((item) => item.cartItemId !== cartItemId),
    })),

  clearCart: () => set({ cartItems: [] }),

  toggleFavorite: (productId) =>
    set((state) => ({
      favorites: state.favorites.includes(productId)
        ? state.favorites.filter((id) => id !== productId) // Scoate de la favorite dacă există
        : [...state.favorites, productId], // Adaugă dacă nu există
    })),
}));