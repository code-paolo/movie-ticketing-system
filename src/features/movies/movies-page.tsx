import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { mockMovies } from "@/data/mock-movies";
import { useFilterStore } from "@/stores/filter-store";
import { useMovieFilters } from "@/hooks/use-movie-filters";
import { SearchBar } from "./search-bar";
import { FilterPanel } from "./filter-panel";
import { MovieCard } from "./movie-card";
import { Button } from "@/components/ui/button";

const ITEMS_PER_PAGE = 5;

export function MoviesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const { selectedGenres, sortBy, toggleGenre, setSortBy, resetFilters } =
    useFilterStore();
  const isInitializedRef = useRef(false);
  const isSyncingToUrlRef = useRef(false);

  // Initialize from URL params on mount
  useEffect(() => {
    if (isInitializedRef.current) return;

    const genreParams = searchParams.getAll("genre");
    const sortParam = searchParams.get("sort") || "title";

    // Reset filters first to ensure clean state
    resetFilters();

    // Set genres from URL
    if (genreParams.length > 0) {
      genreParams.forEach((genre) => {
        toggleGenre(genre);
      });
    }

    // Set sort from URL
    if (sortParam !== "title") {
      setSortBy(sortParam as any);
    }

    isInitializedRef.current = true;
  }, []); // Run only once on mount

  // Get current page from URL or default to 1
  const currentPage = parseInt(searchParams.get("page") || "1", 10);

  // Get filtered and sorted movies using reusable hook
  const filteredAndSortedMovies = useMovieFilters({
    movies: mockMovies,
    selectedGenres,
    sortBy,
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredAndSortedMovies.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentMovies = filteredAndSortedMovies.slice(startIndex, endIndex);

  // Update URL params when filters change
  useEffect(() => {
    if (!isInitializedRef.current) return; // Don't sync until initialized

    isSyncingToUrlRef.current = true;

    const params = new URLSearchParams();

    // Add genres
    if (selectedGenres.length > 0) {
      selectedGenres.forEach((genre) => params.append("genre", genre));
    }

    // Add sort
    if (sortBy !== "title") {
      params.set("sort", sortBy);
    }

    // Add page (reset to 1 when filters change)
    const page = searchParams.get("page");
    if (page && parseInt(page) !== 1) {
      params.set("page", "1");
    }

    setSearchParams(params, { replace: true });

    // Reset flag after a short delay
    setTimeout(() => {
      isSyncingToUrlRef.current = false;
    }, 0);
  }, [selectedGenres, sortBy]);

  // Function to update page in URL
  const updatePage = (newPage: number) => {
    const params = new URLSearchParams(searchParams);
    if (newPage === 1) {
      params.delete("page");
    } else {
      params.set("page", newPage.toString());
    }
    setSearchParams(params, { replace: true });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/10">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-foreground via-foreground to-foreground/60 bg-clip-text text-transparent">
            Discover Movies
          </h1>
          <p className="text-muted-foreground text-lg">
            Browse our collection of amazing movies
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-24">
              <div className="mb-6">
                <SearchBar />
              </div>

              {/* Mobile Filter Toggle Button */}
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="w-full mb-4 lg:hidden flex items-center justify-between"
              >
                <span className="flex items-center">
                  <svg
                    className="w-5 h-5 mr-2"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                  </svg>
                  Filters
                  {selectedGenres.length > 0 && (
                    <span className="ml-2 bg-primary text-primary-foreground text-xs rounded-full px-2 py-0.5">
                      {selectedGenres.length}
                    </span>
                  )}
                </span>
                <svg
                  className={`w-4 h-4 transition-transform ${
                    showFilters ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </Button>

              {/* Filter Panel - Always visible on desktop, toggleable on mobile */}
              <div
                className={`${
                  showFilters ? "block" : "hidden"
                } lg:block transition-all`}
              >
                <FilterPanel />
              </div>
            </div>
          </aside>

          <main className="lg:col-span-3">
            {filteredAndSortedMovies.length === 0 ? (
              <div className="text-center py-20">
                <svg
                  className="w-24 h-24 mx-auto mb-6 text-muted-foreground"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <h3 className="text-2xl font-bold mb-2">No movies found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters to see more results
                </p>
              </div>
            ) : (
              <>
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    Showing {startIndex + 1}-
                    {Math.min(endIndex, filteredAndSortedMovies.length)} of{" "}
                    {filteredAndSortedMovies.length} movie(s)
                  </p>
                  {totalPages > 1 && (
                    <p className="text-sm text-muted-foreground">
                      Page {currentPage} of {totalPages}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {currentMovies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                  ))}
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-8">
                    <Button
                      variant="outline"
                      onClick={() => updatePage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                    >
                      <svg
                        className="w-4 h-4 mr-2"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                      Previous
                    </Button>

                    <div className="flex items-center gap-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                        (page) => {
                          // Show first, last, current, and adjacent pages
                          if (
                            page === 1 ||
                            page === totalPages ||
                            Math.abs(page - currentPage) <= 1
                          ) {
                            return (
                              <Button
                                key={page}
                                variant={
                                  page === currentPage ? "default" : "outline"
                                }
                                size="sm"
                                onClick={() => updatePage(page)}
                                className="min-w-10"
                              >
                                {page}
                              </Button>
                            );
                          } else if (
                            page === currentPage - 2 ||
                            page === currentPage + 2
                          ) {
                            return (
                              <span key={page} className="px-2">
                                ...
                              </span>
                            );
                          }
                          return null;
                        }
                      )}
                    </div>

                    <Button
                      variant="outline"
                      onClick={() =>
                        updatePage(Math.min(totalPages, currentPage + 1))
                      }
                      disabled={currentPage === totalPages}
                    >
                      Next
                      <svg
                        className="w-4 h-4 ml-2"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </Button>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
