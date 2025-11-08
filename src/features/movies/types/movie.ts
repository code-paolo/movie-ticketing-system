export interface Movie {
  id: string;
  title: string;
  posterUrl: string;
  genre: string[];
  rating: number;
  duration: number;
  releaseDate: string;
  description: string;
  price: number;
  theater?: string;
  format?: string;
}

export interface FilterOptions {
  searchQuery: string;
  selectedGenres: string[];
  priceRange: [number, number];
  sortBy: "title" | "rating" | "price" | "releaseDate";
}
