
import React, { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MovieSection from "./components/MovieSection";
import Watchlist from "./pages/Watchlist";

import { WatchlistProvider } from "./context/WatchlistContext";
import "./App.css";

function Home() {
  return (
    <>
      <Hero />
      <MovieSection />
    </>
  );
}

function ScrollHandler() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.substring(1);

      // Wait until the page section has rendered.
      requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    } else if (location.pathname === "/") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, [location.pathname, location.hash]);

  return null;
}

function NotFound() {
  return (
    <div className="not-found">
      <h1>404 - Page Not Found</h1>

      <p>
        Looks like this page wandered off into another universe.
      </p>

      <Link to="/" className="back-home-btn">
        Back to Home
      </Link>
    </div>
  );
}

function App() {
  return (
    <WatchlistProvider>
      <BrowserRouter>
        <ScrollHandler />

        <div className="app">
          <Navbar />

          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/watchlist" element={<Watchlist />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </WatchlistProvider>
  );
}

export default App;
