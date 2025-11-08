import type { Movie } from "@/features/movies/types/movie";

export const mockMovies: Movie[] = [
  {
    id: "1",
    title: "Cosmic Odyssey",
    posterUrl:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop",
    genre: ["Sci-Fi", "Adventure"],
    rating: 8.5,
    duration: 148,
    releaseDate: "2024-03-15",
    description:
      "A thrilling journey through space and time as astronauts discover a mysterious portal to another dimension.",
    price: 12.99,
  },
  {
    id: "2",
    title: "The Last Guardian",
    posterUrl:
      "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop",
    genre: ["Action", "Thriller"],
    rating: 7.8,
    duration: 132,
    releaseDate: "2024-02-20",
    description:
      "A retired special forces operative must protect a young witness from a dangerous criminal organization.",
    price: 11.99,
  },
  {
    id: "3",
    title: "Moonlight Serenade",
    posterUrl:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
    genre: ["Romance", "Drama"],
    rating: 8.2,
    duration: 118,
    releaseDate: "2024-01-10",
    description:
      "Two strangers meet on a moonlit night and discover an unexpected connection that changes their lives forever.",
    price: 10.99,
  },
  {
    id: "4",
    title: "Shadow Realm",
    posterUrl:
      "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=600&fit=crop",
    genre: ["Horror", "Mystery"],
    rating: 7.5,
    duration: 105,
    releaseDate: "2024-04-05",
    description:
      "A group of friends uncover a dark secret in an abandoned mansion that threatens their sanity.",
    price: 11.49,
  },
  {
    id: "5",
    title: "Laugh Out Loud",
    posterUrl:
      "https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=400&h=600&fit=crop",
    genre: ["Comedy"],
    rating: 7.2,
    duration: 95,
    releaseDate: "2024-03-01",
    description:
      "A hilarious misadventure of a struggling comedian who accidentally becomes an internet sensation.",
    price: 9.99,
  },
  {
    id: "6",
    title: "Chronicles of Valdoria",
    posterUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop",
    genre: ["Fantasy", "Adventure"],
    rating: 8.9,
    duration: 165,
    releaseDate: "2024-05-12",
    description:
      "An epic tale of a young hero destined to save the kingdom from an ancient evil awakening.",
    price: 13.99,
  },
  {
    id: "7",
    title: "Speed Limit",
    posterUrl:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=600&fit=crop",
    genre: ["Action", "Crime"],
    rating: 7.6,
    duration: 110,
    releaseDate: "2024-02-28",
    description:
      "High-octane car chases and explosive action as a street racer is forced to work undercover for the FBI.",
    price: 11.99,
  },
  {
    id: "8",
    title: "The Documentary: Life",
    posterUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
    genre: ["Documentary"],
    rating: 8.7,
    duration: 120,
    releaseDate: "2024-01-15",
    description:
      "A profound exploration of human existence and the interconnectedness of all living things.",
    price: 8.99,
  },
  {
    id: "9",
    title: "Pixel Perfect",
    posterUrl:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=600&fit=crop",
    genre: ["Animation", "Family"],
    rating: 8.1,
    duration: 102,
    releaseDate: "2024-04-20",
    description:
      "An animated adventure inside a video game where digital characters discover they have free will.",
    price: 10.99,
  },
  {
    id: "10",
    title: "Noir City",
    posterUrl:
      "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
    genre: ["Crime", "Drama", "Thriller"],
    rating: 8.3,
    duration: 138,
    releaseDate: "2024-03-22",
    description:
      "A detective investigates a series of murders in a rain-soaked city where everyone has something to hide.",
    price: 12.49,
  },
  {
    id: "11",
    title: "Quantum Hearts",
    posterUrl:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
    genre: ["Sci-Fi", "Romance"],
    rating: 7.9,
    duration: 125,
    releaseDate: "2024-02-14",
    description:
      "A physicist discovers a way to communicate across parallel universes and falls in love with her alternate self.",
    price: 11.49,
  },
  {
    id: "12",
    title: "The Wilderness Within",
    posterUrl:
      "https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?w=400&h=600&fit=crop",
    genre: ["Drama", "Adventure"],
    rating: 8.4,
    duration: 142,
    releaseDate: "2024-01-25",
    description:
      "A soul-searching journey of a man who leaves civilization behind to find himself in the untamed wilderness.",
    price: 10.99,
  },
];

export const allGenres = Array.from(
  new Set(mockMovies.flatMap((movie) => movie.genre))
).sort();
