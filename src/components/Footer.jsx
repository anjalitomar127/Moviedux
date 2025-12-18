import React from "react";
import "../styles.css";

function Footer() {
  const fullYear = new Date().getFullYear();
  return (
    <div>
      <footer className="footer">
        <p className="footer-text">Copyright &copy; {fullYear} Moviedux</p>
      </footer>
    </div>
  );
}

export default Footer;
