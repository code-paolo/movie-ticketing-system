import { create } from "zustand";
import toast from "react-hot-toast";
import type { Movie } from "@/features/movies/types/movie";
import type { CartItem } from "@/features/cart/types/cart";

interface CartStore {
  items: CartItem[];
  addToCart: (movie: Movie) => void;
  removeFromCart: (movieId: string) => void;
  updateQuantity: (movieId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],

  addToCart: (movie: Movie) => {
    const items = get().items;
    const existingItem = items.find((item) => item.movie.id === movie.id);

    if (existingItem) {
      set({
        items: items.map((item) =>
          item.movie.id === movie.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      });
      toast.success(
        `Added another "${movie.title}" to cart (Qty: ${
          existingItem.quantity + 1
        })`
      );
    } else {
      set({ items: [...items, { movie, quantity: 1 }] });
      toast.success(`"${movie.title}" added to cart! ($${movie.price})`);
    }
  },

  removeFromCart: (movieId: string) => {
    const movie = get().items.find((item) => item.movie.id === movieId);
    set({ items: get().items.filter((item) => item.movie.id !== movieId) });
    if (movie) {
      toast(`"${movie.movie.title}" removed from cart`, {
        icon: "ℹ️",
        style: {
          background: "hsl(214 95% 93%)",
          color: "hsl(214 60% 35%)",
          border: "1px solid hsl(214 95% 85%)",
        },
      });
    }
  },

  updateQuantity: (movieId: string, quantity: number) => {
    if (quantity <= 0) {
      get().removeFromCart(movieId);
      return;
    }

    set({
      items: get().items.map((item) =>
        item.movie.id === movieId ? { ...item, quantity } : item
      ),
    });
  },

  clearCart: () => {
    set({ items: [] });
  },

  getTotalPrice: () => {
    return get().items.reduce(
      (total, item) => total + item.movie.price * item.quantity,
      0
    );
  },

  getTotalItems: () => {
    return get().items.reduce((total, item) => total + item.quantity, 0);
  },
}));
