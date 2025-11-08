import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import type { Movie } from "@/features/movies/types/movie";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface MovieSuggestionPaneProps {
  title: string;
  movies: Movie[];
}

export const MovieSuggestionPane = ({
  title,
  movies,
}: MovieSuggestionPaneProps) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      const currentScroll = scrollContainerRef.current.scrollLeft;
      scrollContainerRef.current.scrollTo({
        left:
          direction === "left"
            ? currentScroll - scrollAmount
            : currentScroll + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  if (movies.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">{title}</h2>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => scroll("left")}
            className="rounded-full w-9 h-9 p-0"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => scroll("right")}
            className="rounded-full w-9 h-9 p-0"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </Button>
        </div>
      </div>

      <div
        ref={scrollContainerRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {movies.map((movie) => (
          <Card
            key={movie.id}
            className="flex-shrink-0 w-[200px] bg-gradient-to-br from-card to-card/95 border-border/50 hover:shadow-lg transition-all duration-300 cursor-pointer group"
            onClick={() => navigate(`/movie/${movie.id}`)}
          >
            <CardContent className="p-0">
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  className="w-full h-[280px] object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-md flex items-center gap-1">
                  <svg className="w-3 h-3 fill-yellow-400" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  <span className="text-xs font-semibold text-white">
                    {movie.rating}
                  </span>
                </div>
              </div>
              <div className="p-3 space-y-1">
                <h3 className="font-semibold text-sm line-clamp-1">
                  {movie.title}
                </h3>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{movie.duration} min</span>
                  <span className="font-semibold text-foreground">
                    ${movie.price}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};




