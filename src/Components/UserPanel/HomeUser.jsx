import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllMovies } from "../../Redux/Movie/movieSlice";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./HomeUser.css";
import { fetchAds } from "../../Redux/Ads/adsSlice";
import { MovieGrid, LoadingSpinner } from "../Common";

const HomeUser = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { movies, status } = useSelector((state) => state.movies);
  const { ads, adstatus } = useSelector((state) => state.ads);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [carouselIndex, setCarouselIndex] = useState(0);
  const carouselTimerRef = useRef(null);

  useEffect(() => {
    dispatch(fetchAllMovies());
    dispatch(fetchAds());
  }, [dispatch, location]);

  // Auto-rotate carousel
  useEffect(() => {
    if (movies.length > 0) {
      carouselTimerRef.current = setInterval(() => {
        setCarouselIndex((prev) => (prev + 1) % Math.min(3, movies.length));
      }, 5000);
    }
    return () => clearInterval(carouselTimerRef.current);
  }, [movies]);

  const handleMovieClick = (movieId) => {
    navigate(`/movie/${movieId}`);
  };

  // Filter movies based on search term, genre, and language
  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = selectedGenre === "" || movie.genre.includes(selectedGenre);
    const matchesLanguage = selectedLanguage === "" || movie.language === selectedLanguage;
    return matchesSearch && matchesGenre && matchesLanguage;
  });

  return (
    <div className="home-user">
      <section className="hero-carousel">
        <div className="carousel-container">
          {status === "loading" ? (
            <LoadingSpinner fullPage={true} size="lg" />
          ) : movies.length > 0 ? (
            <>
              <div className="carousel-slide">
                <img
                  src={movies[carouselIndex]?.image}
                  alt={movies[carouselIndex]?.title}
                  className="carousel-image"
                  onClick={() => handleMovieClick(movies[carouselIndex]._id)}
                  role="button"
                  tabIndex={0}
                />
                <div className="carousel-overlay">
                  <div className="carousel-content">
                    <h2 className="carousel-title">{movies[carouselIndex]?.title}</h2>
                    <p className="carousel-meta">
                      {movies[carouselIndex]?.genre} • {movies[carouselIndex]?.language}
                    </p>
                    <button
                      className="carousel-button"
                      onClick={() => handleMovieClick(movies[carouselIndex]._id)}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
              <div className="carousel-controls">
                <button
                  className="carousel-arrow carousel-arrow-prev"
                  onClick={() =>
                    setCarouselIndex((prev) =>
                      prev === 0 ? Math.min(3, movies.length) - 1 : prev - 1
                    )
                  }
                  aria-label="Previous movie"
                >
                  ‹
                </button>
                <div className="carousel-dots">
                  {movies.slice(0, 3).map((_, index) => (
                    <button
                      key={index}
                      className={`carousel-dot ${
                        index === carouselIndex ? "active" : ""
                      }`}
                      onClick={() => setCarouselIndex(index)}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
                <button
                  className="carousel-arrow carousel-arrow-next"
                  onClick={() =>
                    setCarouselIndex((prev) =>
                      (prev + 1) % Math.min(3, movies.length)
                    )
                  }
                  aria-label="Next movie"
                >
                  ›
                </button>
              </div>
            </>
          ) : null}
        </div>
      </section>

      {/* Ads Section */}
      {adstatus === "succeeded" && ads.length > 0 && (
        <section className="ads-section">
          <div className="ads-container">
            <div className="ads-carousel">
              {ads.map((ad) => (
                <Link
                  key={ad._id}
                  to={ad.link}
                  className="ad-card"
                  title={ad.title}
                >
                  <img src={ad.imageUrl} alt={ad.title} />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <div className="home-container">
        {/* Search and Filters */}
        <section className="search-filters">
          <div className="filters-wrapper">
            <input
              type="text"
              placeholder="Search movies by title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
              aria-label="Search movies"
            />
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="filter-select"
              aria-label="Filter by genre"
            >
              <option value="">All Genres</option>
              <option value="Action">Action</option>
              <option value="Comedy">Comedy</option>
              <option value="Drama">Drama</option>
              <option value="Horror">Horror</option>
              <option value="Romance">Romance</option>
              <option value="Sci-Fi">Sci-Fi</option>
            </select>
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="filter-select"
              aria-label="Filter by language"
            >
              <option value="">All Languages</option>
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
              <option value="Tamil">Tamil</option>
              <option value="Telugu">Telugu</option>
            </select>
          </div>
        </section>

        {/* Movies Grid */}
        <section className="movies-section">
          <h2 className="section-title">Now Showing</h2>
          {status === "loading" ? (
            <LoadingSpinner size="lg" />
          ) : filteredMovies.length > 0 ? (
            <MovieGrid
              movies={filteredMovies.map((movie) => ({
                ...movie,
                onClick: () => handleMovieClick(movie._id),
              }))}
              onMovieClick={handleMovieClick}
            />
          ) : (
            <div className="empty-state">
              <p>No movies found matching your search criteria</p>
              <button
                className="reset-button"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedGenre("");
                  setSelectedLanguage("");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default HomeUser;
