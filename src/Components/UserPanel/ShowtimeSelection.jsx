import React, { useState, useEffect } from 'react';
import { LoadingSpinner, Alert } from '../Common';
import Showtimes from './Showtimes';
import './ShowtimeSelection.css';

const ShowtimeSelection = ({ movieId, theaterId, movieName, onShowtimeSelect }) => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [availableDates, setAvailableDates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    generateAvailableDates();
  }, []);

  const generateAvailableDates = () => {
    try {
      setLoading(true);
      const dates = [];
      const today = new Date();

      // Generate next 7 days
      for (let i = 0; i < 7; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() + i);
        dates.push({
          date: date.toISOString().split('T')[0],
          dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
          dayNum: date.getDate(),
          month: date.toLocaleDateString('en-US', { month: 'short' }),
          isToday: i === 0,
        });
      }

      setAvailableDates(dates);
      setSelectedDate(dates[0].date);
      setError(null);
    } catch (err) {
      setError('Failed to generate available dates.');
      console.error('Error generating dates:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="showtime-selection-loading">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="showtime-selection-container">
      {/* Header Section */}
      <div className="showtime-header">
        <h2 className="showtime-title">Select Date & Showtime</h2>
        <p className="showtime-subtitle">
          {movieName ? `Movie: ${movieName}` : 'Choose your preferred date and time'}
        </p>
      </div>

      {/* Date Selector */}
      <div className="date-selector-section">
        <h3 className="section-label">Select Date</h3>
        <div className="date-buttons-grid">
          {availableDates.map((dateObj) => (
            <button
              key={dateObj.date}
              className={`date-button ${selectedDate === dateObj.date ? 'active' : ''}`}
              onClick={() => setSelectedDate(dateObj.date)}
              aria-label={`Select ${dateObj.dayName}, ${dateObj.month} ${dateObj.dayNum}`}
            >
              <span className="date-day">{dateObj.dayName}</span>
              <span className="date-number">{dateObj.dayNum}</span>
              <span className="date-month">{dateObj.month}</span>
              {dateObj.isToday && <span className="badge-today">Today</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Showtimes Section */}
      <div className="showtimes-section">
        <h3 className="section-label">Available Showtimes</h3>
        {error ? (
          <Alert
            type="error"
            title="Error Loading Showtimes"
            message={error}
            dismissible={true}
          />
        ) : (
          <Showtimes
            movieId={movieId}
            theaterId={theaterId}
            selectedDate={selectedDate}
            onShowtimeSelect={onShowtimeSelect}
          />
        )}
      </div>

      {/* Info Section */}
      <div className="showtime-info">
        <div className="info-item">
          <span className="info-icon">📍</span>
          <span>Theatre & Movie confirmed</span>
        </div>
        <div className="info-item">
          <span className="info-icon">📅</span>
          <span>Select your preferred date</span>
        </div>
        <div className="info-item">
          <span className="info-icon">⏰</span>
          <span>Choose a showtime to proceed</span>
        </div>
      </div>
    </div>
  );
};

export default ShowtimeSelection;
