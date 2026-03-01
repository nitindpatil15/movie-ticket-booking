import React, { useState, useEffect } from 'react';
import { LoadingSpinner, Alert } from '../Common';
import './SeatLayout.css';

const SeatLayout = ({ showtimeId, theatreId, onSeatsSelect }) => {
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSeats();
  }, [showtimeId, theatreId]);

  const fetchSeats = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        `/api/v2/movie/seats?showtimeId=${showtimeId}&theatreId=${theatreId}`,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
      const data = await response.json();
      if (data.success) {
        setSeats(data.data);
      } else {
        setError('Failed to load seats. Please try again.');
      }
    } catch (error) {
      console.error('Error fetching seats:', error);
      setError('Error loading seats. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSeatClick = (seat) => {
    if (seat.isBooked) return;

    const seatId = seat._id;
    const isSelected = selectedSeats.some((s) => s._id === seatId);

    if (isSelected) {
      setSelectedSeats(selectedSeats.filter((s) => s._id !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const getSeatClass = (seat) => {
    if (seat.isBooked) return 'seat seat-booked';
    if (selectedSeats.some((s) => s._id === seat._id)) return 'seat seat-selected';

    switch (seat.category) {
      case 'Premium':
        return 'seat seat-premium';
      case 'Couple':
        return 'seat seat-couple';
      case 'Accessible':
        return 'seat seat-accessible';
      default:
        return 'seat seat-regular';
    }
  };

  const getTotalPrice = () => {
    return selectedSeats.reduce((sum, seat) => sum + (seat.price || 250), 0);
  };

  const groupSeatsByRow = () => {
    const grouped = {};
    seats.forEach((seat) => {
      if (!grouped[seat.row]) {
        grouped[seat.row] = [];
      }
      grouped[seat.row].push(seat);
    });
    return grouped;
  };

  if (loading) {
    return (
      <div className="seat-layout-loading">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="seat-layout-error">
        <Alert
          type="error"
          title="Error Loading Seats"
          message={error}
          dismissible={false}
        />
        <button className="retry-button" onClick={fetchSeats}>
          Retry
        </button>
      </div>
    );
  }

  const seatsByRow = groupSeatsByRow();
  const rows = Object.keys(seatsByRow).sort();

  return (
    <div className="seat-layout-container">
      <div className="seat-layout-main">
        <div className="screen-label">🎬 SCREEN</div>

        <div className="seats-grid">
          {rows.map((row) => (
            <div key={row} className="seat-row">
              <div className="row-label">{row}</div>
              <div className="row-seats">
                {seatsByRow[row].map((seat) => (
                  <button
                    key={seat._id}
                    className={getSeatClass(seat)}
                    onClick={() => handleSeatClick(seat)}
                    disabled={seat.isBooked}
                    title={`${row}-${seat.number} (${seat.category}) - ₹${seat.price || 250}`}
                    aria-label={`Seat ${row}-${seat.number}`}
                  >
                    {seat.number}
                  </button>
                ))}
              </div>
              <div className="row-label">{row}</div>
            </div>
          ))}
        </div>

        <div className="seat-legend">
          <div className="legend-item">
            <div className="seat seat-regular"></div>
            <span>Regular (₹250)</span>
          </div>
          <div className="legend-item">
            <div className="seat seat-premium"></div>
            <span>Premium (₹400)</span>
          </div>
          <div className="legend-item">
            <div className="seat seat-couple"></div>
            <span>Couple (₹500)</span>
          </div>
          <div className="legend-item">
            <div className="seat seat-accessible"></div>
            <span>Accessible (₹300)</span>
          </div>
          <div className="legend-item">
            <div className="seat seat-booked"></div>
            <span>Booked</span>
          </div>
          <div className="legend-item">
            <div className="seat seat-selected"></div>
            <span>Selected</span>
          </div>
        </div>
      </div>

      <div className="seat-selection-panel">
        <h3 className="panel-title">📍 Selected Seats</h3>

        {selectedSeats.length === 0 ? (
          <div className="no-seats">
            <p className="no-seats-icon">🪑</p>
            <p className="no-seats-text">No seats selected yet</p>
            <p className="no-seats-hint">Click on available seats to select</p>
          </div>
        ) : (
          <>
            <div className="selected-seats-list">
              {selectedSeats.map((seat) => (
                <div key={seat._id} className="selected-seat-item">
                  <span className="seat-name">
                    {seat.row}-{seat.number}
                  </span>
                  <span className="seat-category">{seat.category}</span>
                  <span className="seat-price">₹{seat.price || 250}</span>
                </div>
              ))}
            </div>

            <div className="seat-summary">
              <div className="summary-row">
                <span className="summary-label">Total Seats:</span>
                <span className="summary-value">{selectedSeats.length}</span>
              </div>
              <div className="summary-row summary-total">
                <span className="summary-label">Total Price:</span>
                <span className="total-price">₹{getTotalPrice()}</span>
              </div>
            </div>

            <button
              className="proceed-button"
              onClick={() => onSeatsSelect(selectedSeats, getTotalPrice())}
            >
              Proceed to Payment →
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default SeatLayout;
