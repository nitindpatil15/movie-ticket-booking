import React from 'react';
import MovieCard from './MovieCard';
import './MovieGrid.css';

const MovieGrid = ({ 
  movies = [], 
  loading = false, 
  error = null,
  columns = 4,
  onMovieClick
}) => {
  if (error) {
    return (
      <div className="movie-grid-error">
        <p>⚠️ {error}</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className={`movie-grid movie-grid-cols-${columns}`}>
        {[...Array(8)].map((_, i) => (
          <div key={i} className="movie-card-skeleton">
            <div className="skeleton-image"></div>
            <div className="skeleton-content">
              <div className="skeleton-title"></div>
              <div className="skeleton-meta"></div>
              <div className="skeleton-footer"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!movies || movies.length === 0) {
    return (
      <div className="movie-grid-empty">
        <p>🍿 No movies found</p>
      </div>
    );
  }

  return (
    <div className={`movie-grid movie-grid-cols-${columns}`}>
      {movies.map((movie) => (
        <MovieCard
          key={movie._id || movie.id}
          movieId={movie._id || movie.id}
          title={movie.title || movie.name}
          genre={Array.isArray(movie.genre) ? movie.genre.join(', ') : movie.genre}
          rating={movie.rating || movie.averageRating || 0}
          posterUrl={movie.posterUrl || movie.poster}
          releaseDate={movie.releaseDate}
          language={movie.language}
          onClick={onMovieClick ? () => onMovieClick(movie) : undefined}
        />
      ))}
    </div>
  );
};

export default MovieGrid;
