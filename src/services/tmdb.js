
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const BASE_URL = "https://api.themoviedb.org/3";

export async function fetchMovies(language = "en") {
  if (!API_KEY) {
    throw new Error(
      "TMDB API key is missing. Please check your .env file."
    );
  }

  const url = new URL(`${BASE_URL}/discover/movie`);

  url.searchParams.set("api_key", API_KEY);
  url.searchParams.set("language", `${language}-IN`);
  url.searchParams.set("with_original_language", language);
  url.searchParams.set("sort_by", "popularity.desc");
  url.searchParams.set("include_adult", "false");
  url.searchParams.set("page", "1");

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Unable to fetch movies from TMDB.");
  }

  const data = await response.json();

  return data.results.map((movie) => ({
    id: movie.id,
    title: movie.title,
    year: movie.release_date
      ? movie.release_date.slice(0, 4)
      : "N/A",
    rating: movie.vote_average
      ? movie.vote_average.toFixed(1)
      : null,
    language: movie.original_language,
    poster: movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : null,
  }));
}
