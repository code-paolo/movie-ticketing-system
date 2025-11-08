import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { mockMovies } from "@/data/mock-movies";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useCartStore } from "@/stores/cart-store";
import { MovieSuggestionPane } from "@/components/shared/movie-suggestion-pane";
import toast from "react-hot-toast";

// Mock theater data
const theaters = [
  {
    id: "1",
    name: "Cineplex Downtown",
    location: "123 Main St, Downtown",
    formats: ["2D", "3D", "IMAX"],
  },
  {
    id: "2",
    name: "Star Cinema Mall",
    location: "456 Shopping Blvd, West Side",
    formats: ["2D", "3D"],
  },
  {
    id: "3",
    name: "IMAX Theater Complex",
    location: "789 Cinema Ave, North District",
    formats: ["IMAX", "Dolby Cinema"],
  },
  {
    id: "4",
    name: "Local Theater",
    location: "321 Community Rd, East Side",
    formats: ["2D"],
  },
];

export function MovieDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const addToCart = useCartStore((state) => state.addToCart);
  const [selectedTheater, setSelectedTheater] = useState<string>("");
  const [selectedFormat, setSelectedFormat] = useState<string>("");

  const movie = mockMovies.find((m) => m.id === id);

  // Get available formats for selected theater
  const availableFormats = selectedTheater
    ? theaters.find((t) => t.id === selectedTheater)?.formats || []
    : [];

  if (!movie) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Movie not found</h2>
          <Button onClick={() => navigate("/movies")}>Back to Movies</Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedTheater) {
      toast.error("Please select a theater first");
      return;
    }
    if (!selectedFormat) {
      toast.error("Please select a format");
      return;
    }

    const theater = theaters.find((t) => t.id === selectedTheater);
    const movieWithDetails = {
      ...movie,
      theater: theater?.name,
      format: selectedFormat,
    };
    addToCart(movieWithDetails);
    toast.success(
      `${movie.title} (${selectedFormat}) at ${theater?.name} added to cart!`
    );
  };

  // Reset format when theater changes
  const handleTheaterChange = (theaterId: string) => {
    setSelectedTheater(theaterId);
    setSelectedFormat("");
  };

  // Get similar movies (same genre, exclude current movie)
  const suggestedMovies = mockMovies
    .filter(
      (m) => m.id !== movie.id && m.genre.some((g) => movie.genre.includes(g))
    )
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 8);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/10">
      {/* Hero Section with Backdrop */}
      <div className="relative h-[500px] md:h-[600px] overflow-hidden">
        {/* Backdrop Cover Photo */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1920&h=1080&fit=crop"
            alt="Movie backdrop"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/60" />
        </div>

        {/* Content Overlay */}
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="absolute top-4 left-4 bg-background/80 backdrop-blur-sm hover:bg-background z-10"
          >
            <svg
              className="w-4 h-4 mr-2"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back
          </Button>

          <div className="flex flex-col md:flex-row items-center md:items-end gap-8 w-full mt-16 md:mt-0">
            {/* Poster - Profile Picture Style */}
            <div className="flex-shrink-0 relative z-20">
              <div className="relative group">
                {/* Shadow/Glow effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/40 via-primary/20 to-accent/40 rounded-2xl blur-lg opacity-50 group-hover:opacity-70 transition duration-300"></div>

                {/* Poster Card */}
                <Card className="relative overflow-hidden shadow-2xl border-2 border-primary/20 w-[220px] md:w-[300px] rounded-2xl bg-card">
                  <img
                    src={movie.posterUrl}
                    alt={movie.title}
                    className="w-full h-[330px] md:h-[450px] object-cover"
                  />
                  {/* Rating Badge Overlay */}
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 shadow-2xl border-2 border-yellow-400">
                    <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    <span className="text-xl">{movie.rating}</span>
                  </div>
                </Card>
              </div>
            </div>

            {/* Title and Quick Info */}
            <div className="flex-1 text-center md:text-left pb-0 md:pb-8">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent drop-shadow-2xl">
                {movie.title}
              </h1>

              {/* Genre Badges */}
              <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-6">
                {movie.genre.map((genre) => (
                  <Badge
                    key={genre}
                    variant="secondary"
                    className="text-sm px-3 py-1 bg-background/80 backdrop-blur-sm"
                  >
                    {genre}
                  </Badge>
                ))}
              </div>

              {/* Quick Info Pills */}
              <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 text-sm md:text-base">
                <div className="flex items-center gap-2 bg-background/90 backdrop-blur-md px-4 py-2 rounded-full border border-border/50 shadow-lg">
                  <svg className="w-4 h-4 fill-yellow-400" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  <span className="font-semibold">{movie.rating}/10</span>
                </div>
                <div className="flex items-center gap-2 bg-background/90 backdrop-blur-md px-4 py-2 rounded-full border border-border/50 shadow-lg">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span>{movie.duration} min</span>
                </div>
                <div className="bg-background/90 backdrop-blur-md px-4 py-2 rounded-full border border-border/50 shadow-lg font-semibold">
                  {new Date(movie.releaseDate).getFullYear()}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 -mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar - Actions */}
          <div className="lg:col-span-3 space-y-6">
            {/* Select Theater - Prominent with Primary Background */}
            <Card className="bg-primary text-primary-foreground shadow-xl border-primary">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2 text-lg">
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                  Select Theater
                </h3>
                <div className="space-y-2">
                  {theaters.map((theater) => (
                    <button
                      key={theater.id}
                      onClick={() => handleTheaterChange(theater.id)}
                      className={`w-full text-left p-3 rounded-lg border transition-all ${
                        selectedTheater === theater.id
                          ? "border-primary-foreground bg-primary-foreground/20 shadow-md"
                          : "border-primary-foreground/30 hover:border-primary-foreground/50 hover:bg-primary-foreground/10"
                      }`}
                    >
                      <div className="font-medium text-sm">{theater.name}</div>
                      <div className="text-xs opacity-80 mt-1">
                        {theater.location}
                      </div>
                      <div className="flex gap-1 mt-2">
                        {theater.formats.map((format) => (
                          <Badge
                            key={format}
                            variant="outline"
                            className="text-xs border-primary-foreground/30 text-primary-foreground"
                          >
                            {format}
                          </Badge>
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Select Format - Prominent with Primary Background */}
            {selectedTheater && (
              <Card className="bg-primary text-primary-foreground shadow-xl border-primary animate-in fade-in slide-in-from-top-4 duration-300">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2 text-lg">
                    <svg
                      className="w-5 h-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="2" y="7" width="20" height="15" rx="2" ry="2" />
                      <polyline points="17 2 12 7 7 2" />
                    </svg>
                    Select Format
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {availableFormats.map((format) => (
                      <button
                        key={format}
                        onClick={() => setSelectedFormat(format)}
                        className={`p-3 rounded-lg border font-medium text-sm transition-all ${
                          selectedFormat === format
                            ? "border-primary-foreground bg-primary-foreground/20 shadow-md"
                            : "border-primary-foreground/30 hover:border-primary-foreground/50 hover:bg-primary-foreground/10"
                        }`}
                      >
                        {format}
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Ticket Price & CTA - Prominent with Primary Background */}
            <Card className="bg-primary text-primary-foreground shadow-xl border-primary sticky top-24">
              <CardContent className="p-6 text-center space-y-4">
                <div>
                  <p className="text-sm opacity-90 mb-1">Ticket Price</p>
                  <p className="text-4xl font-bold">${movie.price}</p>
                </div>

                {/* Selection Summary */}
                {(selectedTheater || selectedFormat) && (
                  <div className="text-xs space-y-1 p-3 bg-primary-foreground/10 rounded-lg border border-primary-foreground/20">
                    {selectedTheater && (
                      <div className="flex items-center justify-center gap-2">
                        <svg
                          className="w-3 h-3"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>
                          {theaters.find((t) => t.id === selectedTheater)?.name}
                        </span>
                      </div>
                    )}
                    {selectedFormat && (
                      <div className="flex items-center justify-center gap-2">
                        <svg
                          className="w-3 h-3"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>{selectedFormat}</span>
                      </div>
                    )}
                  </div>
                )}

                <Button
                  onClick={handleAddToCart}
                  size="lg"
                  disabled={!selectedTheater || !selectedFormat}
                  variant="secondary"
                  className="w-full shadow-lg hover:shadow-xl transition-all"
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  Add to Cart
                </Button>
                <Button
                  onClick={() => {
                    if (selectedTheater && selectedFormat) {
                      handleAddToCart();
                      navigate("/cart");
                    } else {
                      toast.error("Please select theater and format first");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}
                  variant="outline"
                  size="lg"
                  className="w-full border-primary-foreground/30 hover:bg-primary-foreground/10"
                >
                  Buy Now
                </Button>

                {(!selectedTheater || !selectedFormat) && (
                  <p className="text-xs opacity-80">
                    Please select theater and format above
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-9 space-y-6">
            {/* Movie Info Card */}
            <Card className="bg-gradient-to-br from-card to-card/95 shadow-lg border-border/50">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="16" x2="12" y2="12" />
                    <line x1="12" y1="8" x2="12.01" y2="8" />
                  </svg>
                  Movie Details
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">
                      Release Date
                    </div>
                    <div className="font-semibold">
                      {new Date(movie.releaseDate).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">
                      Duration
                    </div>
                    <div className="font-semibold flex items-center gap-1">
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      {movie.duration} min
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Rating</div>
                    <div className="font-semibold flex items-center gap-1">
                      <svg
                        className="w-4 h-4 fill-yellow-400"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                      {movie.rating}/10
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">
                      Language
                    </div>
                    <div className="font-semibold">English</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Synopsis */}
            <Card className="bg-gradient-to-br from-card to-card/95 shadow-lg border-border/50">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                  Synopsis
                </h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {movie.description}
                </p>
              </CardContent>
            </Card>

            {/* Additional Info */}
            <Card className="bg-gradient-to-br from-card to-card/95 shadow-lg border-border/50">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">
                  Additional Information
                </h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b border-border/50">
                    <span className="text-muted-foreground">Director</span>
                    <span className="font-medium">Christopher Nolan</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border/50">
                    <span className="text-muted-foreground">Subtitles</span>
                    <span className="font-medium">
                      English, Spanish, French
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border/50">
                    <span className="text-muted-foreground">Audio</span>
                    <span className="font-medium">Dolby Atmos, DTS:X</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-muted-foreground">
                      Available Formats
                    </span>
                    <span className="font-medium">
                      {selectedTheater
                        ? availableFormats.join(", ")
                        : "Select theater first"}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Movies You May Like */}
        {suggestedMovies.length > 0 && (
          <div className="mt-16">
            <MovieSuggestionPane
              title="Movies You May Like"
              movies={suggestedMovies}
            />
          </div>
        )}
      </div>
    </div>
  );
}
