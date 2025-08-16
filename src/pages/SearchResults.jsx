import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { api, IMAGE_BASE_URL } from "../utils/api";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";
import "./MyStyle.css"; // reuse same grid styling as Home

function SearchResults({ onMovieClick }) {
  const { query } = useParams();
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchSearchMovies = async (searchQuery, pageNumber) => {
    try {
      setLoading(true);
      const res = await api.get(`/search/movie`, {
        params: { query: searchQuery, page: pageNumber }
      });
      setMovies(res.data.results);
      setTotalPages(res.data.total_pages);
    } catch (err) {
      console.error("Error fetching search results:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (query) {
      fetchSearchMovies(query, page);
    }
  }, [query, page]);

  return (
    <div className="home-container">
      <h2>Search Results for: {query}</h2>

      {loading ? (
        <p>Loading...</p>
      ) : movies.length === 0 ? (
        <p>No results found.</p>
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

      {movies.length > 0 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={(newPage) => setPage(newPage)}
        />
      )}
    </div>
  );
}

export default SearchResults;
