import { create } from "zustand";
import type { FilterOptions } from "@/features/movies/types/movie";

interface FilterStore extends FilterOptions {
  setSearchQuery: (query: string) => void;
  toggleGenre: (genre: string) => void;
  setPriceRange: (range: [number, number]) => void;
  setSortBy: (sortBy: FilterOptions["sortBy"]) => void;
  resetFilters: () => void;
}

const initialState: FilterOptions = {
  searchQuery: "",
  selectedGenres: [],
  priceRange: [0, 20],
  sortBy: "title",
};

export const useFilterStore = create<FilterStore>((set, get) => ({
  ...initialState,

  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
  },

  toggleGenre: (genre: string) => {
    const selectedGenres = get().selectedGenres;
    if (selectedGenres.includes(genre)) {
      set({ selectedGenres: selectedGenres.filter((g) => g !== genre) });
    } else {
      set({ selectedGenres: [...selectedGenres, genre] });
    }
  },

  setPriceRange: (range: [number, number]) => {
    set({ priceRange: range });
  },

  setSortBy: (sortBy: FilterOptions["sortBy"]) => {
    set({ sortBy });
  },

  resetFilters: () => {
    set(initialState);
  },
}));
