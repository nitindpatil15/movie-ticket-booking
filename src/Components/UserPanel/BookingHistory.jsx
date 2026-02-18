import React, { useState, useEffect } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { BK_URI } from "../../constant";
import "./BookingHistory.css";

const BookingHistory = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const token = Cookies.get("accessToken");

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
      console.error("Error fetching bookings:", error);
      setMessage("Error fetching booking history");
    }
    setLoading(false);
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) {
      return;
    }

    try {
      await axios.delete(`${BK_URI}/booking/user/bookings/${bookingId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });
      setMessage("Booking cancelled successfully");
      fetchBookings(); // Refresh the list
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || "Error cancelling booking");
      console.error("Error:", error);
    }
  };

  if (loading) {
    return <div className="booking-history-container">Loading...</div>;
  }

  return (
    <div className="booking-history-container">
      <h2>My Booking History</h2>
      
      {message && (
        <div className={`message ${message.includes("successfully") ? "success" : "error"}`}>
          {message}
        </div>
      )}

      {bookings.length > 0 ? (
        <div className="bookings-list">
          {bookings.map((booking) => (
            <div key={booking._id} className="booking-card">
              <div className="booking-header">
                <h3>{booking.movie?.title || "Movie Name"}</h3>
                <span className="booking-id">Order ID: {booking.orderId}</span>
              </div>

              <div className="booking-details">
                <div className="detail-row">
                  <span className="detail-label">Theatre:</span>
                  <span className="detail-value">
                    {booking.theatre?.name}, {booking.theatre?.city}
                  </span>
                </div>

                <div className="detail-row">
                  <span className="detail-label">Showtime:</span>
                  <span className="detail-value">{booking.showtime?.showtime}</span>
                </div>

                <div className="detail-row">
                  <span className="detail-label">Date:</span>
                  <span className="detail-value">
                    {new Date(booking.showtime?.date).toLocaleDateString()}
                  </span>
                </div>

                <div className="detail-row">
                  <span className="detail-label">Seats:</span>
                  <span className="detail-value">
                    {booking.seats?.map((seat) => `${seat.row}${seat.number}`).join(", ")}
                  </span>
                </div>

                <div className="detail-row">
                  <span className="detail-label">Total Cost:</span>
                  <span className="detail-value total-cost">${booking.total}</span>
                </div>

                <div className="detail-row">
                  <span className="detail-label">Booking Date:</span>
                  <span className="detail-value">
                    {new Date(booking.date).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <div className="booking-actions">
                {booking.status !== "cancelled" && (
                  <button
                    onClick={() => handleCancelBooking(booking._id)}
                    className="cancel-btn"
                  >
                    Cancel Booking
                  </button>
                )}
                {booking.status === "cancelled" && (
                  <span className="status-badge cancelled">Cancelled</span>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-bookings">
          <p>No bookings found. Start booking movies now!</p>
        </div>
      )}
    </div>
  );
};

export default BookingHistory;
