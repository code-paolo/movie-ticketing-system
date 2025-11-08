import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";

interface Category {
  name: string;
  count: number;
  imageUrl: string;
  gradient: string;
}

const categories: Category[] = [
  {
    name: "Action",
    count: 2,
    imageUrl:
      "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=800&h=600&fit=crop",
    gradient: "from-red-600/80 to-orange-600/80",
  },
  {
    name: "Sci-Fi",
    count: 2,
    imageUrl:
      "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=800&h=600&fit=crop",
    gradient: "from-blue-600/80 to-purple-600/80",
  },
  {
    name: "Romance",
    count: 2,
    imageUrl:
      "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&h=600&fit=crop",
    gradient: "from-pink-600/80 to-rose-600/80",
  },
  {
    name: "Horror",
    count: 1,
    imageUrl:
      "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=800&h=600&fit=crop",
    gradient: "from-gray-900/80 to-red-900/80",
  },
  {
    name: "Comedy",
    count: 1,
    imageUrl:
      "https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=800&h=600&fit=crop",
    gradient: "from-yellow-600/80 to-amber-600/80",
  },
  {
    name: "Fantasy",
    count: 1,
    imageUrl:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&h=600&fit=crop",
    gradient: "from-purple-600/80 to-indigo-600/80",
  },
  {
    name: "Thriller",
    count: 2,
    imageUrl:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&h=600&fit=crop",
    gradient: "from-slate-800/80 to-slate-900/80",
  },
  {
    name: "Drama",
    count: 2,
    imageUrl:
      "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=800&h=600&fit=crop",
    gradient: "from-teal-600/80 to-cyan-600/80",
  },
  {
    name: "Crime",
    count: 2,
    imageUrl:
      "https://images.unsplash.com/photo-1554224311-beee415c201f?w=800&h=600&fit=crop",
    gradient: "from-gray-700/80 to-gray-800/80",
  },
  {
    name: "Adventure",
    count: 2,
    imageUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
    gradient: "from-green-600/80 to-emerald-600/80",
  },
  {
    name: "Documentary",
    count: 1,
    imageUrl:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&h=600&fit=crop",
    gradient: "from-amber-700/80 to-orange-700/80",
  },
  {
    name: "Animation",
    count: 1,
    imageUrl:
      "https://images.unsplash.com/photo-1578632292335-df3abbb0d586?w=800&h=600&fit=crop",
    gradient: "from-fuchsia-600/80 to-pink-600/80",
  },
];

export function CategoriesPage() {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryName: string) => {
    navigate(`/movies?genre=${encodeURIComponent(categoryName)}`);
  };

  return (
    <div className="min-h-screen py-16 bg-gradient-to-br from-background via-background to-muted/10">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20">
            <span className="text-sm font-medium">🎬 Browse by Genre</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Movie Categories
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore movies by your favorite genres. Click on any category to
            discover amazing films.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Card
              key={category.name}
              onClick={() => handleCategoryClick(category.name)}
              className="group relative overflow-hidden cursor-pointer border-border/50 hover:shadow-2xl transition-all duration-500 h-64"
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${category.imageUrl})` }}
              />

              {/* Gradient Overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-t ${category.gradient} transition-opacity duration-300 group-hover:opacity-90`}
              />

              {/* Content */}
              <div className="relative h-full flex flex-col justify-end p-6 text-white">
                <div className="transform transition-transform duration-300 group-hover:translate-y-[-8px]">
                  <h2 className="text-3xl font-bold mb-2">{category.name}</h2>
                  <p className="text-white/90 text-sm">
                    {category.count} {category.count === 1 ? "movie" : "movies"}{" "}
                    available
                  </p>
                </div>

                {/* Hover Arrow */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg
                    className="w-5 h-5 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom CTAs */}
        <div className="mt-16 space-y-8">
          <div className="text-center">
            <p className="text-muted-foreground mb-4">
              Can't find what you're looking for?
            </p>
            <button
              onClick={() => navigate("/movies")}
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
            >
              Browse All Movies
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>

          {/* Assessment CTA */}
          <div className="text-center">
            <p className="text-muted-foreground mb-4">
              Don't know what to watch?
            </p>
            <button
              onClick={() => navigate("/assessment")}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-secondary to-accent text-secondary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium shadow-lg"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
              Take Movie Quiz
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
