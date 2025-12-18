import React from "react";
import MovieCard from "./MovieCard";
import "../styles.css";
import { useOutletContext } from "react-router-dom";



const Watchlist = () => {
    // get values passed from RootLayout
  const { movies, watchlist, toggleWatchlist } = useOutletContext();
  return (
    <div>
    
      <h1 className="title">Your Watch list</h1>
      <div className="watchlist">

{
  watchlist.map(id => {

 //watchlist is just an array of IDs of movies the user added (e.g., [1, 5, 7]).
//.map() loops over this array.
//For each id inside watchlist, it runs the arrow function.


    const movie =movies.find (movie => movie.id === id );

    //movies is the full array of movie objects loaded from movies.json.
    //.find() searches through movies and picks the one where movie.id  (from the big list )matches the current id( in watchlist)


    return <MovieCard key={id} movie={movie} toggleWatchlist={toggleWatchlist} isWatchlisted={true } />
    //Render MovieCard for each match
  }
)
}



      </div>
  
    </div>
  );
};

export default Watchlist;
