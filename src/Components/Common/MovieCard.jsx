import React from 'react';
import { Link } from 'react-router-dom';
import './MovieCard.css';

const MovieCard = ({ 
  movieId, 
  title, 
  genre, 
  rating, 
  posterUrl, 
  releaseDate,
  language,
  onClick 
}) => {
  const getRatingColor = (rating) => {
    if (rating >= 8) return 'rating-excellent';
    if (rating >= 7) return 'rating-good';
    if (rating >= 6) return 'rating-average';
    return 'rating-poor';
  };

  const formatDate = (date) => {
    const options = { month: 'short', year: 'numeric' };
    return new Date(date).toLocaleDateString('en-US', options);
  };

  return (
    <Link 
      to={`/movie/${movieId}`} 
      className="movie-card"
      onClick={onClick}
    >
      <div className="movie-card-image">
        <img 
          src={posterUrl || '/placeholder-movie.png'} 
          alt={title}
          loading="lazy"
        />
        <div className="movie-card-overlay">
          <button className="btn btn-primary btn-sm">Book Now</button>
        </div>
      </div>

      <div className="movie-card-content">
        <h3 className="movie-card-title">{title}</h3>
        
        <div className="movie-card-meta">
          <span className="movie-genre">{genre}</span>
          {language && <span className="movie-language">{language}</span>}
        </div>

        <div className="movie-card-footer">
          <div className={`movie-rating ${getRatingColor(rating)}`}>
            <span className="rating-value">{rating.toFixed(1)}</span>
            <span className="rating-icon">⭐</span>
          </div>
          {releaseDate && (
            <span className="movie-date">{formatDate(releaseDate)}</span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
