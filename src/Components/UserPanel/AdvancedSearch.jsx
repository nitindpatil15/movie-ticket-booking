import React, { useState } from 'react';
import './AdvancedSearch.css';

const AdvancedSearch = ({ onSearch }) => {
  const [searchParams, setSearchParams] = useState({
    search: '',
    genre: '',
    language: '',
    city: '',
    minRating: '',
    maxRating: '',
    status: '',
    startDate: '',
    endDate: '',
  });

  const genres = [
    'Action',
    'Comedy',
    'Drama',
    'Horror',
    'Romance',
    'Thriller',
    'Sci-Fi',
    'Animation',
  ];

  const languages = ['Hindi', 'English', 'Tamil', 'Telugu', 'Kannada', 'Malayalam'];

  const cities = [
    'Mumbai',
    'Delhi',
    'Bangalore',
    'Hyderabad',
    'Chennai',
    'Kolkata',
    'Pune',
    'Ahmedabad',
  ];

  const statuses = ['upcoming', 'running', 'completed'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchParams(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(searchParams);
  };

  const handleReset = () => {
    setSearchParams({
      search: '',
      genre: '',
      language: '',
      city: '',
      minRating: '',
      maxRating: '',
      status: '',
      startDate: '',
      endDate: '',
    });
  };

  const isFiltered = Object.values(searchParams).some(val => val !== '');

  return (
    <div className="advanced-search-container">
      <div className="search-header">
        <h2>🔍 Advanced Movie Search</h2>
        <p>Find your perfect movie with advanced filters</p>
      </div>

      <form onSubmit={handleSearch} className="search-form">
        {/* Main Search Bar */}
        <div className="search-bar-section">
          <input
            type="text"
            name="search"
            placeholder="Search by movie title, actor, director..."
            value={searchParams.search}
            onChange={handleInputChange}
            className="main-search-input"
          />
          <button type="submit" className="search-submit-btn">
            Search
          </button>
        </div>

        {/* Filters Section */}
        <div className="filters-section">
          <div className="filters-grid">
            {/* Genre Filter */}
            <div className="filter-group">
              <label>Genre</label>
              <select
                name="genre"
                value={searchParams.genre}
                onChange={handleInputChange}
                className="filter-select"
              >
                <option value="">All Genres</option>
                {genres.map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            {/* Language Filter */}
            <div className="filter-group">
              <label>Language</label>
              <select
                name="language"
                value={searchParams.language}
                onChange={handleInputChange}
                className="filter-select"
              >
                <option value="">All Languages</option>
                {languages.map(l => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>

            {/* City Filter */}
            <div className="filter-group">
              <label>City</label>
              <select
                name="city"
                value={searchParams.city}
                onChange={handleInputChange}
                className="filter-select"
              >
                <option value="">All Cities</option>
                {cities.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div className="filter-group">
              <label>Status</label>
              <select
                name="status"
                value={searchParams.status}
                onChange={handleInputChange}
                className="filter-select"
              >
                <option value="">All Status</option>
                {statuses.map(s => (
                  <option key={s} value={s}>
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Rating Filter */}
            <div className="filter-group">
              <label>Rating Range</label>
              <div className="rating-inputs">
                <input
                  type="number"
                  name="minRating"
                  placeholder="Min"
                  value={searchParams.minRating}
                  onChange={handleInputChange}
                  min="0"
                  max="10"
                  step="0.1"
                  className="rating-input"
                />
                <span className="rating-separator">-</span>
                <input
                  type="number"
                  name="maxRating"
                  placeholder="Max"
                  value={searchParams.maxRating}
                  onChange={handleInputChange}
                  min="0"
                  max="10"
                  step="0.1"
                  className="rating-input"
                />
              </div>
            </div>

            {/* Date Range Filter */}
            <div className="filter-group">
              <label>Release Date Range</label>
              <div className="date-inputs">
                <input
                  type="date"
                  name="startDate"
                  value={searchParams.startDate}
                  onChange={handleInputChange}
                  className="date-input"
                />
                <span className="date-separator">to</span>
                <input
                  type="date"
                  name="endDate"
                  value={searchParams.endDate}
                  onChange={handleInputChange}
                  className="date-input"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="filter-actions">
            <button
              type="submit"
              className="apply-filters-btn"
            >
              Apply Filters
            </button>
            {isFiltered && (
              <button
                type="button"
                onClick={handleReset}
                className="reset-filters-btn"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Active Filters Display */}
        {isFiltered && (
          <div className="active-filters">
            <span className="filters-label">Active Filters:</span>
            {searchParams.search && (
              <span className="filter-tag">Search: {searchParams.search}</span>
            )}
            {searchParams.genre && (
              <span className="filter-tag">Genre: {searchParams.genre}</span>
            )}
            {searchParams.language && (
              <span className="filter-tag">Language: {searchParams.language}</span>
            )}
            {searchParams.city && (
              <span className="filter-tag">City: {searchParams.city}</span>
            )}
            {searchParams.status && (
              <span className="filter-tag">Status: {searchParams.status}</span>
            )}
            {(searchParams.minRating || searchParams.maxRating) && (
              <span className="filter-tag">
                Rating: {searchParams.minRating || '0'} - {searchParams.maxRating || '10'}
              </span>
            )}
            {(searchParams.startDate || searchParams.endDate) && (
              <span className="filter-tag">
                Date: {searchParams.startDate || 'Start'} to {searchParams.endDate || 'End'}
              </span>
            )}
          </div>
        )}
      </form>

      {/* Search Tips */}
      <div className="search-tips">
        <h4>💡 Search Tips:</h4>
        <ul>
          <li>Combine multiple filters for more specific results</li>
          <li>Use rating filter to find highly-rated movies</li>
          <li>Filter by status to find upcoming, running, or completed movies</li>
          <li>Select a city to see available theatres in that area</li>
        </ul>
      </div>
    </div>
  );
};

export default AdvancedSearch;
