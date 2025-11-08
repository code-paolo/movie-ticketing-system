import { useMemo } from "react";
import type { Movie } from "@/features/movies/types/movie";

interface UseMovieFiltersParams {
  movies: Movie[];
  searchQuery?: string;
  selectedGenres: string[];
  sortBy: "title" | "rating" | "price" | "releaseDate";
}
export function useMovieFilters({
  movies,
  searchQuery,
  selectedGenres,
  sortBy,
}: UseMovieFiltersParams) {
  return useMemo(() => {
    let filtered = [...movies];
    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter((movie) =>
        movie.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply genre filter
    if (selectedGenres.length > 0) {
      filtered = filtered.filter((movie) =>
        movie.genre.some((g) => selectedGenres.includes(g))
      );
    }

    // Apply sorting
    filtered.sort((a: Movie, b: Movie) => {
      switch (sortBy) {
        case "title":
          return a.title.localeCompare(b.title);
        case "rating":
          return b.rating - a.rating;
        case "price":
          return a.price - b.price;
        case "releaseDate":
          return (
            new Date(b.releaseDate).getTime() -
            new Date(a.releaseDate).getTime()
          );
        default:
          return 0;
      }
    });

    return filtered;
  }, [movies, searchQuery, selectedGenres, sortBy]);
}
