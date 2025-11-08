import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Question {
  id: number;
  question: string;
  options: {
    text: string;
    value: string;
    icon: string;
  }[];
}

const questions: Question[] = [
  {
    id: 1,
    question: "What's your current mood?",
    options: [
      { text: "Adventurous", value: "adventure", icon: "🗺️" },
      { text: "Relaxed", value: "relaxed", icon: "😌" },
      { text: "Excited", value: "excited", icon: "⚡" },
      { text: "Thoughtful", value: "thoughtful", icon: "🤔" },
    ],
  },
  {
    id: 2,
    question: "How much time do you have?",
    options: [
      { text: "Quick watch (< 90 min)", value: "short", icon: "⏱️" },
      { text: "Standard (90-120 min)", value: "medium", icon: "🕐" },
      { text: "Long movie (> 120 min)", value: "long", icon: "🎬" },
      { text: "No preference", value: "any", icon: "✨" },
    ],
  },
  {
    id: 3,
    question: "What kind of story interests you?",
    options: [
      { text: "Action-packed", value: "action", icon: "💥" },
      { text: "Mind-bending", value: "mystery", icon: "🧩" },
      { text: "Heartwarming", value: "emotional", icon: "❤️" },
      { text: "Funny & lighthearted", value: "comedy", icon: "😂" },
    ],
  },
  {
    id: 4,
    question: "Preferred setting?",
    options: [
      { text: "Future/Sci-Fi", value: "scifi", icon: "🚀" },
      { text: "Fantasy world", value: "fantasy", icon: "🐉" },
      { text: "Real world", value: "realistic", icon: "🌍" },
      { text: "Historical", value: "historical", icon: "📜" },
    ],
  },
  {
    id: 5,
    question: "What do you value most in a movie?",
    options: [
      { text: "Strong characters", value: "characters", icon: "👥" },
      { text: "Exciting plot", value: "plot", icon: "📖" },
      { text: "Visual spectacle", value: "visuals", icon: "🎨" },
      { text: "Emotional impact", value: "emotions", icon: "💫" },
    ],
  },
];

// Recommendation logic based on answers
const getRecommendation = (answers: Record<number, string>) => {
  const values = Object.values(answers);

  // Count occurrences of each value type
  const moodCount: Record<string, number> = {};
  values.forEach((val) => {
    moodCount[val] = (moodCount[val] || 0) + 1;
  });

  // Genre scoring system - each answer contributes to multiple genres
  const genreScores: Record<string, number> = {
    Action: 0,
    Adventure: 0,
    Comedy: 0,
    Drama: 0,
    Fantasy: 0,
    Horror: 0,
    Mystery: 0,
    Romance: 0,
    "Sci-Fi": 0,
    Thriller: 0,
    Crime: 0,
    Animation: 0,
  };

  // Score based on mood
  if (moodCount.adventurous) {
    genreScores.Adventure += moodCount.adventurous * 3;
    genreScores.Action += moodCount.adventurous * 2;
    genreScores.Fantasy += moodCount.adventurous * 1;
  }
  if (moodCount.relaxed) {
    genreScores.Comedy += moodCount.relaxed * 3;
    genreScores.Romance += moodCount.relaxed * 2;
    genreScores.Drama += moodCount.relaxed * 1;
  }
  if (moodCount.excited) {
    genreScores.Action += moodCount.excited * 3;
    genreScores.Thriller += moodCount.excited * 2;
    genreScores["Sci-Fi"] += moodCount.excited * 1;
  }
  if (moodCount.thoughtful) {
    genreScores.Drama += moodCount.thoughtful * 3;
    genreScores.Mystery += moodCount.thoughtful * 2;
    genreScores.Crime += moodCount.thoughtful * 1;
  }

  // Score based on story type
  if (moodCount.action) {
    genreScores.Action += moodCount.action * 3;
    genreScores.Thriller += moodCount.action * 2;
    genreScores.Crime += moodCount.action * 1;
  }
  if (moodCount.mystery) {
    genreScores.Mystery += moodCount.mystery * 3;
    genreScores.Thriller += moodCount.mystery * 2;
    genreScores.Crime += moodCount.mystery * 2;
  }
  if (moodCount.emotional) {
    genreScores.Romance += moodCount.emotional * 3;
    genreScores.Drama += moodCount.emotional * 2;
    genreScores.Animation += moodCount.emotional * 1;
  }
  if (moodCount.comedy) {
    genreScores.Comedy += moodCount.comedy * 3;
    genreScores.Romance += moodCount.comedy * 1;
    genreScores.Animation += moodCount.comedy * 1;
  }

  // Score based on setting
  if (moodCount.scifi) {
    genreScores["Sci-Fi"] += moodCount.scifi * 3;
    genreScores.Action += moodCount.scifi * 2;
    genreScores.Thriller += moodCount.scifi * 1;
  }
  if (moodCount.fantasy) {
    genreScores.Fantasy += moodCount.fantasy * 3;
    genreScores.Adventure += moodCount.fantasy * 2;
    genreScores.Animation += moodCount.fantasy * 1;
  }
  if (moodCount.realistic) {
    genreScores.Drama += moodCount.realistic * 3;
    genreScores.Crime += moodCount.realistic * 2;
    genreScores.Romance += moodCount.realistic * 1;
  }
  if (moodCount.historical) {
    genreScores.Drama += moodCount.historical * 2;
    genreScores.Adventure += moodCount.historical * 2;
    genreScores.Romance += moodCount.historical * 1;
  }

  // Score based on what they value
  if (moodCount.characters) {
    genreScores.Drama += moodCount.characters * 2;
    genreScores.Romance += moodCount.characters * 2;
    genreScores.Comedy += moodCount.characters * 1;
  }
  if (moodCount.plot) {
    genreScores.Thriller += moodCount.plot * 2;
    genreScores.Mystery += moodCount.plot * 2;
    genreScores.Crime += moodCount.plot * 2;
  }
  if (moodCount.visuals) {
    genreScores.Fantasy += moodCount.visuals * 2;
    genreScores["Sci-Fi"] += moodCount.visuals * 2;
    genreScores.Animation += moodCount.visuals * 2;
  }
  if (moodCount.emotions) {
    genreScores.Drama += moodCount.emotions * 2;
    genreScores.Romance += moodCount.emotions * 2;
    genreScores.Animation += moodCount.emotions * 1;
  }

  // Get top 3 genres by score
  const sortedGenres = Object.entries(genreScores)
    .sort((a, b) => b[1] - a[1])
    .filter(([_, score]) => score > 0);

  // Return top 1-3 genres based on scores
  let recommendedGenres: string[] = [];
  if (sortedGenres.length > 0) {
    const topScore = sortedGenres[0][1];

    // Include genres that are within 70% of the top score
    recommendedGenres = sortedGenres
      .filter(([_, score]) => score >= topScore * 0.7)
      .slice(0, 3)
      .map(([genre]) => genre);
  }

  // Fallback to Action if no genres matched
  if (recommendedGenres.length === 0) {
    recommendedGenres = ["Action"];
  }

  return {
    genres: recommendedGenres,
    reason: getRecommendationReason(answers, recommendedGenres),
  };
};

const getRecommendationReason = (
  _answers: Record<number, string>,
  genres: string[]
) => {
  const genreReasons: Record<string, string> = {
    Action: "excitement and adrenaline-pumping sequences",
    Adventure: "epic journeys and exploration",
    Comedy: "laughter and lighthearted entertainment",
    Drama: "deep, realistic stories with strong character development",
    Fantasy: "magical worlds and fantastical adventures",
    Horror: "thrills and chills that keep you on the edge",
    Mystery: "complex puzzles and intriguing plot twists",
    Romance: "heartwarming stories that tug at your emotions",
    "Sci-Fi": "futuristic worlds and mind-bending concepts",
    Thriller: "intense suspense and gripping narratives",
    Crime: "intricate plots and detective work",
    Animation: "stunning visuals and imaginative storytelling",
  };

  if (genres.length === 1) {
    return `Based on your preferences, we think you'd love ${
      genres[0]
    } movies with ${genreReasons[genres[0]] || "engaging content"}!`;
  } else if (genres.length === 2) {
    return `Your answers suggest you'd enjoy a mix of ${genres[0]} for ${
      genreReasons[genres[0]] || "great content"
    } and ${genres[1]} for ${genreReasons[genres[1]] || "entertainment"}!`;
  } else {
    return `You have diverse tastes! We recommend ${genres[0]}, ${
      genres[1]
    }, and ${genres[2]} - perfect for someone who appreciates ${
      genreReasons[genres[0]] || "variety"
    }!`;
  }
};

export function AssessmentPage() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResult, setShowResult] = useState(false);
  const [recommendation, setRecommendation] = useState<{
    genres: string[];
    reason: string;
  } | null>(null);

  const handleAnswer = (value: string) => {
    const newAnswers = {
      ...answers,
      [questions[currentQuestion].id]: value,
    };
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // All questions answered
      const result = getRecommendation(newAnswers);
      setRecommendation(result);
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResult(false);
    setRecommendation(null);
  };

  const handleViewMovies = (genre?: string) => {
    if (recommendation) {
      if (genre) {
        // View specific genre
        navigate(`/movies?genre=${encodeURIComponent(genre)}`);
      } else {
        // View all recommended genres
        const genreParams = recommendation.genres
          .map((g) => `genre=${encodeURIComponent(g)}`)
          .join("&");
        navigate(`/movies?${genreParams}`);
      }
    }
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (showResult && recommendation) {
    return (
      <div className="min-h-screen py-16 bg-gradient-to-br from-background via-background to-muted/10 flex items-center justify-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <Card className="border-border/50 shadow-2xl bg-gradient-to-br from-card to-card/95">
            <CardContent className="p-8 md:p-12 text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
                <svg
                  className="w-10 h-10 text-primary-foreground"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {recommendation.genres.length === 1
                  ? `We recommend: ${recommendation.genres[0]}!`
                  : `Perfect Match: ${recommendation.genres.join(", ")}!`}
              </h2>

              <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
                {recommendation.reason}
              </p>

              {/* Genre buttons */}
              {recommendation.genres.length > 1 && (
                <div className="mb-6">
                  <p className="text-sm text-muted-foreground mb-3">
                    Explore by genre:
                  </p>
                  <div className="flex flex-wrap gap-3 justify-center">
                    {recommendation.genres.map((genre) => (
                      <button
                        key={genre}
                        onClick={() => handleViewMovies(genre)}
                        className="px-6 py-3 rounded-lg border-2 border-primary/30 bg-primary/5 hover:bg-primary/10 hover:border-primary/50 transition-all text-sm font-medium"
                      >
                        <svg
                          className="w-4 h-4 inline mr-2"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <rect
                            x="2"
                            y="7"
                            width="20"
                            height="15"
                            rx="2"
                            ry="2"
                          />
                          <polyline points="17 2 12 7 7 2" />
                        </svg>
                        {genre}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => handleViewMovies()}
                  className="px-8 py-6 text-lg shadow-lg"
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="2" y="7" width="20" height="15" rx="2" ry="2" />
                    <polyline points="17 2 12 7 7 2" />
                  </svg>
                  {recommendation.genres.length === 1
                    ? `Explore ${recommendation.genres[0]} Movies`
                    : "Explore All Recommendations"}
                </Button>

                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="px-8 py-6 text-lg"
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="1 4 1 10 7 10" />
                    <polyline points="23 20 23 14 17 14" />
                    <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15" />
                  </svg>
                  Take Again
                </Button>
              </div>

              <button
                onClick={() => navigate("/categories")}
                className="mt-6 text-sm text-muted-foreground hover:text-foreground transition-colors underline"
              >
                Or browse all categories
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16 bg-gradient-to-br from-background via-background to-muted/10">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20">
            <span className="text-sm font-medium">🎯 Movie Finder Quiz</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Find Your Perfect Movie
          </h1>
          <p className="text-lg text-muted-foreground">
            Answer a few quick questions and we'll recommend the perfect genre
            for you!
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-muted-foreground">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span className="text-sm font-medium text-primary">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-primary/80 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <Card className="border-border/50 shadow-xl bg-gradient-to-br from-card to-card/95">
          <CardContent className="p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
              {questions[currentQuestion].question}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {questions[currentQuestion].options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer(option.value)}
                  className="group relative p-6 rounded-xl border-2 border-border/50 hover:border-primary/50 bg-background hover:bg-muted/30 transition-all duration-300 text-left hover:shadow-lg hover:-translate-y-1"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">{option.icon}</div>
                    <div className="flex-1">
                      <p className="font-medium text-lg group-hover:text-primary transition-colors">
                        {option.text}
                      </p>
                    </div>
                    <svg
                      className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </div>
                </button>
              ))}
            </div>

            {currentQuestion > 0 && (
              <div className="mt-8 flex justify-center">
                <button
                  onClick={() => setCurrentQuestion(currentQuestion - 1)}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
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
                  Go back
                </button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Skip Option */}
        <div className="mt-6 text-center">
          <button
            onClick={() => navigate("/categories")}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors underline"
          >
            Skip and browse categories instead
          </button>
        </div>
      </div>
    </div>
  );
}
