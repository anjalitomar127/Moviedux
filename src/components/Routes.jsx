import React from "react";
import {
  createBrowserRouter,
  RouterProvider,
  NavLink,
  Outlet,
  useLocation,
} from "react-router-dom";
import Watchlist from "./Watchlist";
import MovieGrid from "./MovieGrid";
import Header from "./Header";
import Footer from "./Footer";
import "../styles.css";

import { useState, useEffect } from "react";

const RootLayout = () => {
  //So RootLayout is like a parent manager:
  // RootLayout is the parent layout . Whatever is in RootLayout renders on all pages.
  // It fetches and holds the movies and watchlist state.
  // It provides functions to modify the watchlist.
  // It renders common components like Header, Footer, and Navbar.
  // It uses <Outlet> to render child routes (MovieGrid, Watchlist) based on the current path.
  // It passes down state and functions to child routes via Outlet context.

  // RootLayout has an <Outlet /> where child route components render based on the current path.
  // Whatever given in children array of createBrowserRouter are passed to RootLayout for rendering inside <Outlet />

  // If you are on  "/" path, it renders <MovieGrid /> inside <Outlet />
  // If you are on "/watchlist" path, it renders <Watchlist /> inside <Outlet />
  // Navbar from RootLayout stays visible on all pages,
  // while Outlet swaps page content based on the current route.

  const [movies, setMovies] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const location = useLocation();

  useEffect(() => {
    fetch("movies.json")
      .then((res) => res.json())
      .then((data) => setMovies(data))
      .catch((err) => console.log("Fetch error:", err));
  }, []);

  const toggleWatchlist = (movieId) => {
    //movieId = whatever movie.id you passed in the  calling component.
    setWatchlist((prev) => {
      //prev = previous state of watchlist
      if (prev.includes(movieId)) {
        return prev.filter((id) => id !== movieId); //Remove the movie from watchlist if already present.

        // How .filter works:

        // .filter loops over each element of prev.
        // Keeps only those that don’t match movieId.
        // For prev = [1, 2, 5] and movieId = 2:
        // id = 1 → 1 !== 2 ✅ keep
        // id = 2 → 2 !== 2 ❌ remove
        // id = 5 → 5 !== 2 ✅ keep
      } else {
        return [...prev, movieId]; //Add the movie to watchlist if not present.
      }
    });
  };

  //You can name it anything
  return (
    <div>
      {location.pathname === "/" && <Header />}
      {location.pathname === "/watchlist" && <Header />}
      <nav>
        <NavLink to="/" style={{ marginRight: "10px" }}>
          Home
        </NavLink>
        <NavLink to="/watchlist">Watchlist</NavLink>
      </nav>

      <hr />

      {/* Child route content will render here */}
      {/* //Passing data and functions to child routes via Outlet context */}
      {/*You are passing values from the parent layout (RootLayout) down into all its child routes (MovieGrid, Watchlist, etc.) via useOutletContext. */}
      <Outlet context={{ movies, watchlist, toggleWatchlist }} />

      <Footer />
    </div>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <MovieGrid />,
      }, // This is the default child route for "/"
      {
        path: "watchlist",
        element: <Watchlist />,
      },
    ],
  },
]);

// You can add more routes here if neede

export { router };
