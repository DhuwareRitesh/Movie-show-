
import React from "react";
import { useNavigate } from "react-router";
import "./MyStyle1.css";

function MovieCard({ id, title, poster, rating }) {
  const navigate = useNavigate();

  return (
    <div className="movie-card" onClick={() => navigate(`/movie/${id}`)}>
      {poster ? (
        <img src={poster} alt={title} className="movie-poster" />
      ) : (
        <div className="no-image">No Image</div>
      )}
      <div className="movie-info">
        <h3>{title}</h3>
        <p>⭐ {rating?.toFixed(1)}</p>
      </div>
    </div>
  );
}

export default MovieCard;

