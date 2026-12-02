
import { createContext, useContext, useState } from "react";

const WatchlistContext = createContext(null);

const STORAGE_KEY = "cineverse-watchlist";

function loadWatchlist() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState(loadWatchlist);

  function toggleWatchlist(movie) {
    const alreadySaved = watchlist.some(
      (item) => item.id === movie.id
    );

    const updated = alreadySaved
      ? watchlist.filter((item) => item.id !== movie.id)
      : [...watchlist, movie];

    setWatchlist(updated);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      console.warn("Could not save your CineVerse watchlist.");
    }
  }

  return (
    <WatchlistContext.Provider
      value={{ watchlist, toggleWatchlist }}
    >
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  const context = useContext(WatchlistContext);

  if (!context) {
    throw new Error(
      "useWatchlist must be used inside WatchlistProvider"
    );
  }

  return context;
}
