
import { Link } from "react-router-dom";
import { useWatchlist } from "../context/WatchlistContext";
import { BookmarkX, Film } from "lucide-react";
import "./Watchlist.css";

function Watchlist() {
  const { watchlist, toggleWatchlist } = useWatchlist();

  return (
    <section className="watchlist-page">
      <div className="watchlist-heading">
        <h1>My Watchlist</h1>
        <p>
          {watchlist.length === 0
            ? "Your saved movies, all in one place."
            : `${watchlist.length} ${
                watchlist.length === 1 ? "movie" : "movies"
              } saved for later.`}
        </p>
      </div>

      {watchlist.length === 0 ? (
        <div className="watchlist-empty">
          <Film size={48} color="#e50914" />

          <h2>Your watchlist is empty</h2>
          <p>Bookmark movies you want to watch later.</p>

          <Link to="/" className="browse-btn">
            Browse Movies
          </Link>
        </div>
      ) : (
        <div className="movie-grid">
          {watchlist.map((movie) => (
            <div className="movie-card" key={movie.id}>
              {movie.poster ? (
                <img
                  src={movie.poster}
                  alt={`${movie.title} poster`}
                  className="movie-poster"
                  loading="lazy"
                />
              ) : (
                <div className="poster-placeholder">
                  Poster unavailable
                </div>
              )}

              <div className="movie-info">
                <h3>{movie.title}</h3>

                <p>
                  {movie.year || "Year unavailable"}
                  {movie.language ? ` • ${movie.language}` : ""}
                </p>

                {movie.rating && (
                  <p className="movie-rating">
                    ⭐ {movie.rating}
                  </p>
                )}

                <button
                  className="watchlist-btn"
                  onClick={() => toggleWatchlist(movie)}
                  aria-label={`Remove ${movie.title} from watchlist`}
                >
                  <BookmarkX size={18} />
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Watchlist;
