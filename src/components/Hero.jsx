
import React from "react";
import { Play, Info, Star } from "lucide-react";
import "./Hero.css";

function Hero() {
  function watchTrailer() {
    window.open(
      "https://www.youtube.com/results?search_query=Interstellar+official+trailer",
      "_blank",
      "noopener,noreferrer"
    );
  }

  function showMovies() {
    document.getElementById("movies")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <section className="hero">
      <div className="hero-overlay">
        <div className="hero-content">
          <p className="hero-tag">#1 TRENDING MOVIE</p>

          <h1>INTERSTELLAR</h1>

          <div className="hero-details">
            <span>2014</span>
            <span>•</span>
            <span>2h 49m</span>
            <span>•</span>
            <span>Sci-Fi</span>

            <span className="rating">
              <Star
                size={16}
                fill="#ffc107"
                color="#ffc107"
              />
              8.7/10
            </span>
          </div>

          <p className="hero-description">
            A team of explorers travels beyond this galaxy
            to discover whether mankind has a future among
            the stars.
          </p>

          <div className="hero-buttons">
            <button
              className="watch-btn"
              onClick={watchTrailer}
            >
              <Play size={19} fill="currentColor" />
              Watch Trailer
            </button>

            <button
              className="info-btn"
              onClick={showMovies}
            >
              <Info size={19} />
              Explore Movies
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
