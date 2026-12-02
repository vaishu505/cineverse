import React, { useState } from "react";
import {
  Star,
  Bookmark,
  BookmarkCheck,
  Tv,
  X,
} from "lucide-react";
import { useLocation } from "react-router-dom";
import { useWatchlist } from "../context/WatchlistContext";
import "./MovieSection.css";

const movies = [
  {
    id: 1,
    title: "Inception",
    year: 2010,
    rating: 8.8,
    language: "English",
    poster:
      "https://image.tmdb.org/t/p/w500/pIkRyD18kl4FhoCNQuWxWu5cBLM.jpg",
  },
  {
    id: 2,
    title: "Interstellar",
    year: 2014,
    rating: 8.7,
    language: "English",
    poster:
      "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
  },
  {
    id: 3,
    title: "The Dark Knight",
    year: 2008,
    rating: 9.0,
    language: "English",
    poster:
      "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  },
  {
    id: 4,
    title: "Avatar",
    year: 2009,
    rating: 7.9,
    language: "English",
    poster:
      "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
  },
  {
    id: 5,
    title: "Joker",
    year: 2019,
    rating: 8.4,
    language: "English",
    poster:
      "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
  },
  {
    id: 6,
    title: "Avengers: Endgame",
    year: 2019,
    rating: 8.4,
    language: "English",
    poster:
      "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
  },
  {
    id: 7,
    title: "KGF: Chapter 2",
    year: 2022,
    rating: 8.3,
    language: "Kannada",
    poster:
      "https://image.tmdb.org/t/p/w500/b4gYVcl8pParX8Ajg0c8Ww0Q6g.jpg",
  },
];

const tvShows = [
  {
    id: "tv-1",
    title: "Stranger Things",
    year: 2016,
    rating: 8.7,
    language: "English",
    poster:
      "https://image.tmdb.org/t/p/w500/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg",
  },
  {
    id: "tv-2",
    title: "Wednesday",
    year: 2022,
    rating: 8.0,
    language: "English",
    poster:
      "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczokv.jpg",
  },
  {
    id: "tv-3",
    title: "Breaking Bad",
    year: 2008,
    rating: 9.5,
    language: "English",
    poster:
      "https://image.tmdb.org/t/p/w500/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg",
  },
  {
    id: "tv-4",
    title: "The Boys",
    year: 2019,
    rating: 8.7,
    language: "English",
    poster:
      "https://image.tmdb.org/t/p/w500/stTEycfG9928HYGEISBFaG1ngjM.jpg",
  },
];

const languages = [
  "All",
  "English",
  "Telugu",
  "Hindi",
  "Kannada",
];

function createFallbackPoster(title, isTV) {
  const safeTitle = title
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="500" height="750">
      <rect width="500" height="750" fill="#11101b"/>
      <text x="250" y="120" text-anchor="middle"
        font-family="Arial" font-size="24" fill="#a78bfa">
        ${isTV ? "TV SERIES" : "CINEVERSE"}
      </text>
      <text x="250" y="380" text-anchor="middle"
        font-family="Arial" font-size="38" font-weight="bold"
        fill="white">${safeTitle}</text>
      <text x="250" y="680" text-anchor="middle"
        font-family="Arial" font-size="20" fill="#a78bfa">
        CINEVERSE
      </text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function ContentCard({
  item,
  isTV,
  watchlist,
  toggleWatchlist,
  onCardClick,
}) {
  const isSaved = watchlist.some(
    (saved) => saved.id === item.id
  );

  const fallbackPoster = createFallbackPoster(
    item.title,
    isTV
  );

  return (
    <div
      className="movie-card"
      role="button"
      tabIndex={0}
      onClick={onCardClick}
      onKeyDown={(event) => {
        if (
          event.key === "Enter" ||
          event.key === " "
        ) {
          event.preventDefault();
          onCardClick();
        }
      }}
    >
      <div className="poster-container">
        <img
          src={item.poster}
          alt={`${item.title} poster`}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = fallbackPoster;
          }}
        />

        <button
          type="button"
          className="watchlist-btn"
          onClick={(event) => {
            event.stopPropagation();
            toggleWatchlist(item);
          }}
          aria-label={
            isSaved
              ? `Remove ${item.title} from Watchlist`
              : `Add ${item.title} to Watchlist`
          }
        >
          {isSaved ? (
            <BookmarkCheck size={20} />
          ) : (
            <Bookmark size={20} />
          )}
        </button>
      </div>

      <div className="movie-info">
        <h3>{item.title}</h3>

        <div className="movie-meta">
          <span>{item.year}</span>

          <span className="movie-rating">
            <Star
              size={14}
              fill="#ffc107"
              color="#ffc107"
            />
            {item.rating ?? "Not rated"}
          </span>
        </div>

        <p className="movie-language">
          {isTV && <Tv size={13} />}
          {item.language} {isTV ? "TV Series" : ""}
        </p>
      </div>
    </div>
  );
}

function MovieSection() {
  const { watchlist, toggleWatchlist } = useWatchlist();
  const location = useLocation();

  const [movieLanguage, setMovieLanguage] =
    useState("All");

  const [tvLanguage, setTvLanguage] =
    useState("All");

  const [selectedItem, setSelectedItem] =
    useState(null);

  const searchQuery =
    new URLSearchParams(location.search)
      .get("search")
      ?.trim()
      .toLowerCase() || "";

  const filteredMovies = movies.filter(
    (movie) =>
      (movieLanguage === "All" ||
        movie.language === movieLanguage) &&
      movie.title.toLowerCase().includes(searchQuery)
  );

  const filteredShows = tvShows.filter(
    (show) =>
      (tvLanguage === "All" ||
        show.language === tvLanguage) &&
      show.title.toLowerCase().includes(searchQuery)
  );

  return (
    <>
      <section className="movie-section" id="movies">
        <div className="section-heading">
          <h2>
            {searchQuery
              ? "Movie Search Results"
              : "Trending Movies"}
          </h2>

          <span>{filteredMovies.length} Movies</span>
        </div>

        <div className="language-filters">
          {languages.map((language) => (
            <button
              key={language}
              type="button"
              className={
                movieLanguage === language
                  ? "language-btn active"
                  : "language-btn"
              }
              onClick={() =>
                setMovieLanguage(language)
              }
            >
              {language}
            </button>
          ))}
        </div>

        <div className="movie-container">
          {filteredMovies.length ? (
            filteredMovies.map((movie) => (
              <ContentCard
                key={movie.id}
                item={movie}
                isTV={false}
                watchlist={watchlist}
                toggleWatchlist={toggleWatchlist}
                onCardClick={() =>
                  setSelectedItem({
                    ...movie,
                    isTV: false,
                  })
                }
              />
            ))
          ) : (
            <p className="no-movies">
              No movies found.
            </p>
          )}
        </div>
      </section>

      <section
        className="movie-section"
        id="tv-shows"
      >
        <div className="section-heading">
          <h2>
            {searchQuery
              ? "TV Series Search Results"
              : "Popular TV Series"}
          </h2>

          <span>{filteredShows.length} Series</span>
        </div>

        <div className="language-filters">
          {languages.map((language) => (
            <button
              key={language}
              type="button"
              className={
                tvLanguage === language
                  ? "language-btn active"
                  : "language-btn"
              }
              onClick={() =>
                setTvLanguage(language)
              }
            >
              {language}
            </button>
          ))}
        </div>

        <div className="movie-container">
          {filteredShows.length ? (
            filteredShows.map((show) => (
              <ContentCard
                key={show.id}
                item={show}
                isTV={true}
                watchlist={watchlist}
                toggleWatchlist={toggleWatchlist}
                onCardClick={() =>
                  setSelectedItem({
                    ...show,
                    isTV: true,
                  })
                }
              />
            ))
          ) : (
            <p className="no-movies">
              No TV series found.
            </p>
          )}
        </div>
      </section>

      {selectedItem && (
        <div
          className="movie-modal-overlay"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="movie-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <button
              type="button"
              className="movie-modal-close"
              onClick={() => setSelectedItem(null)}
              aria-label="Close details"
            >
              <X size={22} />
            </button>

            <img
              className="movie-modal-poster"
              src={selectedItem.poster}
              alt={`${selectedItem.title} poster`}
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src =
                  createFallbackPoster(
                    selectedItem.title,
                    selectedItem.isTV
                  );
              }}
            />

            <div className="movie-modal-info">
              <h2>{selectedItem.title}</h2>

              <p>
                {selectedItem.year} ·{" "}
                {selectedItem.language}
              </p>

              <p>
                {selectedItem.isTV
                  ? "TV Series"
                  : "Movie"}
              </p>

              <p className="movie-modal-rating">
                <Star
                  size={16}
                  fill="#ffc107"
                  color="#ffc107"
                />
                {selectedItem.rating ?? "Not rated"}
              </p>

              <button
                type="button"
                className="movie-modal-watchlist"
                onClick={() =>
                  toggleWatchlist(selectedItem)
                }
              >
                {watchlist.some(
                  (saved) =>
                    saved.id === selectedItem.id
                )
                  ? "Remove from Watchlist"
                  : "Add to Watchlist"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MovieSection;