import React, { useEffect, useState } from "react";
import { api, IMAGE_BASE_URL } from "../utils/api";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";
import "./MyStyle.css"; // reuse same styling as Home page

function TopRated({ onMovieClick }) {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchTopRatedMovies = async (pageNumber) => {
    try {
      setLoading(true);
      const res = await api.get(`/movie/top_rated?page=${pageNumber}`);
      setMovies(res.data.results);
      setTotalPages(res.data.total_pages);
    } catch (err) {
      console.error("Error fetching top-rated movies:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTopRatedMovies(page);
  }, [page]);

  return (
    <div className="home-container">
      <h2>Top Rated Movies</h2>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              id={movie.id}
              title={movie.title}
              poster={movie.poster_path ? IMAGE_BASE_URL + movie.poster_path : ""}
              rating={movie.vote_average}
              onClick={() => onMovieClick && onMovieClick(movie.id)}
            />
          ))}
        </div>
      )}

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={(newPage) => setPage(newPage)}
      />
    </div>
  );
}

export default TopRated;

