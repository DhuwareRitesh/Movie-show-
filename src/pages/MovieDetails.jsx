import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { api, IMAGE_BASE_URL } from "../utils/api";
import "./MyStyle.css";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchMovieDetails = async (movieId) => {
    try {
      setLoading(true);

      const [detailsRes, castRes] = await Promise.all([
        api.get(`/movie/${movieId}`),
        api.get(`/movie/${movieId}/credits`)
      ]);

      setMovie(detailsRes.data);
      setCast(castRes.data.cast);
    } catch (err) {
      console.error("Error fetching movie details:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchMovieDetails(id);
    }
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!movie) return <p>No movie found.</p>;

  return (
    <div className="details-container">
      {/* Movie Info */}
      <div className="movie-header">
        {movie.poster_path && (
          <img
            src={IMAGE_BASE_URL + movie.poster_path}
            alt={movie.title}
            className="movie-poster-large"
          />
        )}
        <div className="movie-info">
          <h1>{movie.title}</h1>
          <p><strong>Release Date:</strong> {movie.release_date}</p>
          <p><strong>Rating:</strong> ⭐ {movie.vote_average?.toFixed(1)}</p>
          <p>{movie.overview}</p>
        </div>
      </div>

      {/* Cast List */}
      <h2>Cast</h2>
      <div className="cast-grid">
        {cast.map((member) => (
          <div key={member.cast_id} className="cast-card">
            {member.profile_path ? (
              <img
                src={IMAGE_BASE_URL + member.profile_path}
                alt={member.name}
                className="cast-image"
              />
            ) : (
              <div className="no-cast-image">No Image</div>
            )}
            <p>{member.name}</p>
            <span className="character">as {member.character}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieDetails;
