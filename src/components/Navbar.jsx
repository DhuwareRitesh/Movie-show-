import React, { useState } from "react";
import { Link, useNavigate } from "react-router";

import "./MyStyle1.css";

function Navbar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() !== "") {
      navigate(`/search/${query}`);
      setQuery("");
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <h1 className="logo">🎬 Movie Show</h1>
        <Link to="/">Popular</Link>
        <Link to="/top-rated">Top Rated</Link>
        <Link to="/upcoming">Upcoming</Link>
      </div>

      <div className="nav-right">
        <form onSubmit={handleSubmit} className="search-form">
          <input
            type="text"
            placeholder="Search movies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      </div>
    </nav>
  );
}

export default Navbar;
