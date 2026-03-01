import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { fetchAllMovies, fetchMovieById } from "../../Redux/Movie/movieSlice";
import { MovieGrid, LoadingSpinner, Modal, Rating, Alert } from "../Common";
import "./MoviebyId.css";

const MoviebyId = () => {
  const navigate = useNavigate();
  const { movieId } = useParams();
  const dispatch = useDispatch();
  const [showTrailer, setShowTrailer] = useState(false);
  const [alertState, setAlertState] = useState(null);

  const { currentMovie, status, error } = useSelector((state) => state.movies);
  const { movies } = useSelector((state) => state.movies);

  useEffect(() => {
    if (movieId) {
      dispatch(fetchMovieById(movieId));
      dispatch(fetchAllMovies());
    }
  }, [dispatch, movieId]);

  const handleBooking = (movieId) => {
    navigate(`/movie/book/${movieId}`);
  };

  const handleSimilarMovieClick = (movieId) => {
    navigate(`/movie/${movieId}`);
    window.scrollTo(0, 0);
  };

  if (status === "loading") {
    return <LoadingSpinner fullPage={true} size="lg" />;
  }

  if (error) {
    return (
      <div className="movie-by-id">
        <Alert
          type="error"
          title="Error Loading Movie"
          message={error}
          dismissible={false}
        />
      </div>
    );
  }

  if (!currentMovie) {
    return (
      <div className="movie-by-id">
        <Alert
          type="warning"
          title="Movie Not Found"
          message="The movie you're looking for doesn't exist."
          dismissible={false}
        />
      </div>
    );
  }

  const {
    _id,
    title,
    image,
    language,
    genre,
    director,
    cast = [],
    crew = [],
    trailer,
    description,
    duration,
    startDate,
    rating = 4.5,
    reviews = [],
  } = currentMovie;

  const similarMovies = movies.filter((m) => m._id !== _id && m.genre === genre).slice(0, 8);

  return (
    <div className="movie-by-id">
      {alertState && (
        <Alert
          type={alertState.type}
          title={alertState.title}
          message={alertState.message}
          onClose={() => setAlertState(null)}
        />
      )}

      {/* Hero Section */}
      <section className="movie-hero" style={{ backgroundImage: `url(${image})` }}>
        <div className="movie-hero-overlay"></div>
        <div className="movie-hero-content">
          <div className="movie-poster-box">
            <img src={image} alt={title} className="movie-poster" />
            {trailer && (
              <button
                className="btn-trailer"
                onClick={() => setShowTrailer(true)}
                aria-label="View trailer"
              >
                ▶ View Trailer
              </button>
            )}
          </div>
          <div className="movie-info-box">
            <h1 className="movie-title">{title}</h1>
            <div className="movie-meta">
              <span className="meta-item">📅 {new Date(startDate).toLocaleDateString()}</span>
              <span className="meta-item">⏱️ {Math.floor(duration / 60)}h {duration % 60}m</span>
              <span className="meta-item">🌐 {language}</span>
              <span className="meta-item">🎬 {genre}</span>
            </div>
            <div className="movie-rating">
              <Rating value={rating} total={5} readOnly={true} size="lg" />
              <span className="review-count">({reviews.length} reviews)</span>
            </div>
            <p className="movie-description-short">{description.substring(0, 150)}...</p>
            <button
              className="btn-book"
              onClick={() => handleBooking(_id)}
            >
              Book Tickets
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="movie-container">
        {/* About Section */}
        <section className="section-about">
          <h2 className="section-title">About the Movie</h2>
          <p className="section-description">{description}</p>
          {director && (
            <p className="director-info">
              <strong>Director:</strong> {director}
            </p>
          )}
        </section>

        {/* Cast Section */}
        {cast.length > 0 && (
          <section className="section-cast">
            <h2 className="section-title">Cast</h2>
            <div className="cast-grid">
              {cast.map((member) => (
                <div key={member._id} className="cast-card">
                  <div className="cast-image">
                    <img src={member.image} alt={member.name} />
                  </div>
                  <h4 className="cast-name">{member.name}</h4>
                  <p className="cast-role">{member.role}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Crew Section */}
        {crew.length > 0 && (
          <section className="section-crew">
            <h2 className="section-title">Crew</h2>
            <div className="crew-grid">
              {crew.map((member) => (
                <div key={member._id} className="crew-card">
                  <div className="crew-image">
                    <img src={member.image} alt={member.name} />
                  </div>
                  <h4 className="crew-name">{member.name}</h4>
                  <p className="crew-role">{member.role}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Similar Movies Section */}
        {similarMovies.length > 0 && (
          <section className="section-similar">
            <h2 className="section-title">Similar Movies</h2>
            <MovieGrid
              movies={similarMovies.map((movie) => ({
                ...movie,
                onClick: () => handleSimilarMovieClick(movie._id),
              }))}
              onMovieClick={handleSimilarMovieClick}
            />
          </section>
        )}
      </div>

      {/* Trailer Modal */}
      {trailer && (
        <Modal
          isOpen={showTrailer}
          onClose={() => setShowTrailer(false)}
          title="Movie Trailer"
          size="lg"
        >
          <iframe
            width="100%"
            height="500"
            src={trailer}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title="Movie Trailer"
          />
        </Modal>
      )}
    </div>
  );
};

export default MoviebyId;
