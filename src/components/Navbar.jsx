
import React, { useState } from "react";
import { Search, Clapperboard, X } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [searchTerm, setSearchTerm] = useState(
    new URLSearchParams(location.search).get("search") || ""
  );
  const [searchOpen, setSearchOpen] = useState(false);

  function handleSearch(event) {
    event.preventDefault();

    const query = searchTerm.trim();

    if (!query) {
      navigate("/");
      return;
    }

    navigate(`/?search=${encodeURIComponent(query)}#movies`);
    setSearchOpen(true);
  }

  function clearSearch() {
    setSearchTerm("");
    setSearchOpen(false);
    navigate("/");
  }

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        <Clapperboard size={28} />
        <h2>
          Cine<span>Verse</span>
        </h2>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/#movies">Movies</Link>
        <Link to="/#tv-shows">TV Shows</Link>
        <Link to="/watchlist">Watchlist</Link>
      </div>

      <form className={`nav-search ${searchOpen ? "search-open" : ""}`} onSubmit={handleSearch}>
        <input
          type="search"
          placeholder="Search movies & shows..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          aria-label="Search movies and TV shows"
        />

        {searchTerm && (
          <button
            type="button"
            className="search-clear"
            onClick={clearSearch}
            aria-label="Clear search"
          >
            <X size={17} />
          </button>
        )}

        <button type="submit" className="search-submit" aria-label="Search">
          <Search size={21} />
        </button>
      </form>
    </nav>
  );
}

export default Navbar;
