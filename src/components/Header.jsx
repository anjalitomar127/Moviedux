import React from "react";
import "../styles.css";
function Header() {
  return (
    <div className="header">
      <img className="logo" src="logo.png" alt="logo" />
      <h2 className="app-subtitle">
        It is time for popcorn! Find your movie here..
      </h2>
    </div>
  );
}

export default Header;
