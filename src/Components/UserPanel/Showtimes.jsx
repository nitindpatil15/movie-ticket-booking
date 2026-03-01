import React, { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAllShowtimesByTheatreAndMovie } from '../../Redux/Showtime/showtimeSlice';
import { LoadingSpinner, Alert } from '../Common';
import './Showtimes.css';

const Showtimes = ({ movieId, theaterId, selectedDate, onShowtimeSelect }) => {
  const dispatch = useDispatch();
  const { showtimes, loading } = useSelector((state) => state.showtime);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (movieId && theaterId) {
      try {
        setError(null);
        dispatch(getAllShowtimesByTheatreAndMovie({ theatreId: theaterId, movieId }));
      } catch (err) {
        setError('Failed to load showtimes. Please try again.');
        console.error('Error fetching showtimes:', err);
      }
    }
  }, [dispatch, movieId, theaterId]);

  // Filter showtimes by selected date
  const filteredShowtimes = useMemo(() => {
    if (!Array.isArray(showtimes)) return [];

    const dateStr = selectedDate || new Date().toISOString().split('T')[0];

    return showtimes
      .filter((showtime) => {
        const showtimeDate = new Date(showtime.date || showtime.createdAt)
          .toISOString()
          .split('T')[0];
        return (
          showtime.theatreId === theaterId &&
          showtimeDate === dateStr
        );
      })
      .sort((a, b) => {
        const timeA = a.showtime || '00:00';
        const timeB = b.showtime || '00:00';
        return timeA.localeCompare(timeB);
      });
  }, [showtimes, theaterId, selectedDate]);

  const handleShowtimeClick = (showtime) => {
    if (onShowtimeSelect) {
      onShowtimeSelect(showtime);
    }
  };

  if (loading === 'loading') {
    return (
      <div className="showtimes-loading">
        <LoadingSpinner size="md" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert
        type="error"
        title="Error Loading Showtimes"
        message={error}
        dismissible={true}
      />
    );
  }

  if (!selectedDate) {
    return (
      <div className="showtimes-empty">
        <p className="empty-icon">📅</p>
        <p className="empty-text">Please select a date to view showtimes</p>
      </div>
    );
  }

  if (filteredShowtimes.length === 0) {
    return (
      <div className="showtimes-empty">
        <p className="empty-icon">🎬</p>
        <p className="empty-text">No showtimes available for this date</p>
        <p className="empty-hint">Try selecting a different date</p>
      </div>
    );
  }

  return (
    <div className="showtimes-container">
      <div className="showtimes-grid">
        {filteredShowtimes.map((showtime) => (
          <div
            key={showtime._id}
            className="showtime-card"
            onClick={() => handleShowtimeClick(showtime)}
            role="button"
            tabIndex={0}
            aria-label={`${showtime.showtime} - ₹${showtime.ticketPrice}`}
            onKeyPress={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                handleShowtimeClick(showtime);
              }
            }}
          >
            <div className="showtime-time">{showtime.showtime}</div>
            <div className="showtime-format">{showtime.format || 'Standard'}</div>
            <div className="showtime-language">{showtime.language || 'Hindi'}</div>
            <div className="showtime-price">₹{showtime.ticketPrice}</div>
            <div className="showtime-seats">
              {showtime.availableSeats !== undefined ? (
                <>
                  <span className="seats-label">
                    {showtime.availableSeats > 0 ? '✓ Available' : '⨯ Full'}
                  </span>
                  {showtime.availableSeats > 0 && (
                    <span className="seats-count">
                      {showtime.availableSeats} seats left
                    </span>
                  )}
                </>
              ) : (
                <span className="seats-label">✓ Available</span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="showtimes-footer">
        <p className="footer-text">
          🎟️ Showing {filteredShowtimes.length} showtime
          {filteredShowtimes.length !== 1 ? 's' : ''} for this date
        </p>
      </div>
    </div>
  );
};

export default Showtimes;
