import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useFilterStore } from "@/stores/filter-store";
import { allGenres } from "@/data/mock-movies";

export function FilterPanel() {
  const selectedGenres = useFilterStore((state) => state.selectedGenres);
  const sortBy = useFilterStore((state) => state.sortBy);
  const toggleGenre = useFilterStore((state) => state.toggleGenre);
  const setSortBy = useFilterStore((state) => state.setSortBy);
  const resetFilters = useFilterStore((state) => state.resetFilters);

  return (
    <div className="space-y-6 p-6 rounded-lg border bg-gradient-to-br from-card to-card/95 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-lg">Filters</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={resetFilters}
          className="hover:bg-muted/50"
        >
          Reset
        </Button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-3 block">Sort By</label>
          <Select
            value={sortBy}
            onValueChange={(value: any) => setSortBy(value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="title">Title</SelectItem>
              <SelectItem value="rating">Rating</SelectItem>
              <SelectItem value="price">Price</SelectItem>
              <SelectItem value="releaseDate">Release Date</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="text-sm font-medium mb-3 block">Genres</label>
          <div className="space-y-3">
            {allGenres.map((genre) => (
              <div key={genre} className="flex items-center space-x-2">
                <Checkbox
                  id={genre}
                  checked={selectedGenres.includes(genre)}
                  onCheckedChange={() => toggleGenre(genre)}
                />
                <label
                  htmlFor={genre}
                  className="text-sm cursor-pointer flex-1"
                >
                  {genre}
                </label>
              </div>
            ))}
          </div>
        </div>

        {selectedGenres.length > 0 && (
          <div>
            <label className="text-sm font-medium mb-2 block">
              Active Filters
            </label>
            <div className="flex flex-wrap gap-2">
              {selectedGenres.map((genre) => (
                <Badge
                  key={genre}
                  variant="secondary"
                  className="cursor-pointer"
                  onClick={() => toggleGenre(genre)}
                >
                  {genre}
                  <svg
                    className="w-3 h-3 ml-1"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
