import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import { BK_URI } from '../../constant';
import { LoadingSpinner, Alert } from '../Common';
import './BookingHistory.css';

const BookingHistory = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const token = Cookies.get('accessToken');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${BK_URI}/booking/user/bookings`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });
      setBookings(response.data.data || []);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      setMessage({ type: 'error', text: 'Unable to load booking history. Please try again.' });
    }
    setLoading(false);
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      await axios.delete(`${BK_URI}/booking/user/bookings/${bookingId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });
      setMessage({ type: 'success', text: 'Booking cancelled successfully' });
      fetchBookings(); // Refresh the list
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      const errMsg = error.response?.data?.message || 'Error cancelling booking';
      setMessage({ type: 'error', text: errMsg });
      console.error('Error:', error);
    }
  };

  if (loading) {
    return (
      <div className="booking-history-loading">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="booking-history-container">
      <h2 className="page-title">My Booking History</h2>

      {message && (
        <Alert
          type={message.type}
          title={message.type === 'success' ? 'Success' : 'Oops!'}
          message={message.text}
          dismissible={true}
          onClose={() => setMessage(null)}
        />
      )}

      {bookings.length > 0 ? (
        <div className="bookings-list">
          {bookings.map((booking) => (
            <div key={booking._id} className="booking-card">
              <div className="booking-header">
                <h3 className="movie-title">{booking.movie?.title || 'Untitled'}</h3>
                <span className="booking-id">Order #{booking.orderId}</span>
              </div>

              <div className="booking-details">
                <Row label="Theatre" value={`${booking.theatre?.name}, ${booking.theatre?.city}`} />
                <Row label="Showtime" value={booking.showtime?.showtime} />
                <Row label="Date" value={new Date(booking.showtime?.date).toDateString()} />
                <Row
                  label="Seats"
                  value={booking.seats?.map((s) => `${s.row}${s.number}`).join(', ')}
                />
                <Row label="Total" value={`₹${booking.total}`} highlight />
                <Row label="Booked On" value={new Date(booking.date).toLocaleDateString()} />
              </div>

              <div className="booking-actions">
                {booking.status !== 'cancelled' ? (
                  <button
                    onClick={() => handleCancelBooking(booking._id)}
                    className="btn cancel-btn"
                  >
                    Cancel
                  </button>
                ) : (
                  <span className="status-badge cancelled">Cancelled</span>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-bookings">
          <p className="no-bookings-icon">🎫</p>
          <p className="no-bookings-text">No bookings yet.</p>
          <p className="no-bookings-hint">Browse movies and start booking!</p>
        </div>
      )}
    </div>
  );
};

// helper component for rows
const Row = ({ label, value, highlight }) => (
  <div className="detail-row">
    <span className="detail-label">{label}:</span>
    <span className={`detail-value ${highlight ? 'highlight' : ''}`}>{value}</span>
  </div>
);

export default BookingHistory;
