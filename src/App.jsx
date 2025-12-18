import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MovieGrid from "./components/MovieGrid";
import "./styles.css";
import { useState, useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { router } from "./components/Routes.jsx";

function App() {

    

  return <RouterProvider router={router}  />;
}

export default App;
