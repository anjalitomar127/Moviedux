import React from "react";
import MovieCard from "./MovieCard";
import "../styles.css";
import { useState } from "react";
import { useOutletContext } from "react-router-dom";

//Summary (Control Flow हिंदी में)

// Component load होते ही → movies = []

// useEffect चलता है → API से data लाकर setMovies करता है → movies state update होती है → re-render.

// User जब भी search, genre या rating बदलेगा → handle functions state update करेंगे → React re-render करेगा।

// हर re-render पर → filteredMovies फिर से calculate होगी filter functions के आधार पर।

// आखिर में → सिर्फ वही movies MovieCard में दिखेंगी जो filter pass करती हैं।

function MovieGrid() {
  const { movies } = useOutletContext();
  const { watchlist, toggleWatchlist } = useOutletContext();

  const [searchTerm, setSearchTerm] = useState("");
  const [genre, setGenre] = useState("All Genres");
  const [rating, setRating] = useState("All");

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };
  const handleGenreChange = (e) => {
    setGenre(e.target.value);
  };
  const handleRatingChange = (e) => {
    setRating(e.target.value);
  };

  const matchesGenre = (movie, genre) => {
    return (
      genre === "All Genres" ||
      movie.genre.toLowerCase() === genre.toLowerCase()
    );
    //If the user picked "all" which is genre === "all" ,none of the movies are filtered out.
    //The "all" condition just means “don’t filter anything, show everything from the list we already have.”
    //|| → logical OR operator. Means: if the first condition is true, no need to check the second one.
  };

  const matchesSearchTerm = (movie, searchTerm) => {
    return movie.title.toLowerCase().includes(searchTerm.toLowerCase());
  };

  const matchesRating = (movie, rating) => {
    switch (rating) {
      case "All":
        return true; // Show all movies
      case "Good":
        return movie.rating >= 7; // Good movies
      case "Ok":
        return movie.rating > 4 && movie.rating < 7; // Ok movies
      case "Bad":
        return movie.rating <= 4; // Bad movies
      default:
        return true; // Fallback to show all movies
    }
  };
  // Filter the movies based on genre, rating, and search term

  const filteredMovies = Array.isArray(movies)
    ? movies.filter(
        (movie) =>
          matchesGenre(movie, genre) &&
          matchesRating(movie, rating) &&
          matchesSearchTerm(movie, searchTerm)
      )
    : [];
  // Empty dependency array means this runs once only on first render of component. Every time component re-renders, this useEffect will not run again.

  return (
    <div>
      <input
        type="search"
        placeholder="Search movies..."
        className="search-input"
        value={searchTerm}
        onChange={handleSearchChange}
      />

      <div className="filter-bar">
        <div className="filter-slot">
          <label>Genre</label>
          <select
            onChange={handleGenreChange}
            value={genre}
            className="filter-dropdown"
          >
            <option>All Genres</option>
            <option>Action</option>
            <option>Philosophical</option>
            <option>Drama</option>
            <option>Horror</option>
            <option>Thriller</option>
          </select>
        </div>
        <div className="filter-slot">
          <label>Rating</label>
          <select
            onChange={handleRatingChange}
            value={rating}
            className="filter-dropdown"
          >
            <option>All</option>
            <option>Good</option>
            <option>Ok</option>
            <option>Bad</option>
          </select>
        </div>
      </div>

      <div className="movies-grid">
        {filteredMovies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            toggleWatchlist={toggleWatchlist}
            isWatchlisted={watchlist.includes(movie.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default MovieGrid;
