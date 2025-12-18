import React from "react";
import "../styles.css";
import MovieGrid from "./MovieGrid";

function MovieCard({ movie, isWatchlisted, toggleWatchlist }) {
  //movieCard needs to know 3 main details: which movie is it based on id, is it watchlisted, and the toggle logic
  //It is getting these details from Moviegrid component.
  const getRatingClass = (rating) => {
    if (rating >= 8) {
      return "rating-good";
    } else if (rating >= 5) {
      return "rating-ok";
    } else {
      return "rating-bad";
    }
  };

  const handleError = (e) => {
    e.target.src = "images/default.jpg"; // Fallback image path
    //target = the element that triggered the event. in this case, it's the img element.
    //.src = the source attribute of the img element causing the error.
    //e = event object .The event object is automatically passed to the event handler function when the event occurs.
  };
  // Destructure movie prop
  return (
    <div key={movie.id} className="movie-card">
      <p> {movie.title}</p>
      {/* //identify each movie uniquely using key prop //for each different
            movie, show concerned image and title which will be dynamic based on
            id of movie //movie.image and movie.title are from movies.json file
            //images are in public/images folder */}

      <img
        src={`images/${movie.image}`}
        alt={movie.title}
        onError={handleError}
      />
      {/* // Dynamic image source based on movie.image */}
      <div className="movie-card-info">
        <h3 className="movie-card-title">{movie.title} </h3>
        <div>
          <span className="movie-card-genre"> {movie.genre} </span>
          
           {/* Use of Template Literals( special type of strings that allow instertion of new words ) */}
            {/* •	Whatever expression you put inside ${...} gets evaluated and inserted into the string. */}
          <span className={`movie-card-rating ${getRatingClass(movie.rating)}`}>  
           

            {/* movie-card-rating is  base CSS class (always applied) */}
            {/* //adds another CSS class based on the movie’s rating */}
            {/* So the final className might look like:
<p class="movie-card-rating high-rating">8.5</p> */}
            {movie.rating}
          </span>
        </div>

        <label className="switch">
          <input
            type="checkbox"
            checked={isWatchlisted}
            onChange={() => {
              toggleWatchlist(movie.id);
            }}
          ></input>
          <span className="slider"> 
          <span className="slider-label">
            {isWatchlisted ? "In Watchlist" : "Add to Watchlist"}
          </span>
          </span>
        </label>
      </div>
    </div>
  );
}

export default MovieCard;
