import React, { useState, useEffect } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import "./PaymentForm.css";
import { BK_URI, token as constToken } from "../../constant";

const PaymentForm = ({ selectedSeats, showtimeId, theatreId, movieId, userId, onClose }) => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [ticketPrice, setTicketPrice] = useState(0);
  const [total, setTotal] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load Razorpay script on mount
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  // Fetch ticket price
  useEffect(() => {
    const fetchShowtime = async () => {
      try {
        const token = Cookies.get("accessToken");
        const response = await axios.get(`${BK_URI}/showtimes/${showtimeId}`, {
          withCredentials: true,
          headers: { Authorization: `Bearer ${token}` },
        });
        if (response.status === 200) {
          const { ticketPrice } = response.data.data;
          setTicketPrice(ticketPrice);
          setTotal(ticketPrice * selectedSeats.length);
        }
      } catch (error) {
        console.error("Error fetching showtime details:", error);
        setError("Failed to fetch ticket price. Please refresh.");
      }
    };

    fetchShowtime();
  }, [showtimeId, selectedSeats.length]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name || !email || !phone) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!window.Razorpay) {
      setError("Razorpay SDK not loaded. Please refresh the page.");
      return;
    }
    setBusy(true);

    try {
      // 1. Initialize payment and create provisional booking
      const initResp = await axios.post(
        `${BK_URI}/payment/initialize`,
        {
          amount: total,
          paymentMethod: "razorpay",
          movieId,
          showtimeId,
          theatreId,
          selectedSeats,
          userId,
          name,
          phone,
        },
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${Cookies.get("accessToken") || constToken}` },
        }
      );

      const { orderId, bookingId } = initResp.data.data;

      // 2. Open Razorpay Checkout
      const razorpayOptions = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID,
        order_id: orderId,
        amount: total * 100, // Razorpay expects amount in paise
        currency: "INR",
        name: "Movie Ticket Booking",
        description: `${selectedSeats.length} ticket(s)`,
        customer_notifiction: 1,
        prefill: {
          name,
          email,
          contact: phone,
        },
        handler: async (response) => {
          // 3. Verify payment on backend
          try {
            await axios.post(
              `${BK_URI}/payment/confirm`,
              {
                paymentId: response.razorpay_payment_id,
                orderId: response.razorpay_order_id,
                signature: response.razorpay_signature,
                bookingId,
              },
              { withCredentials: true, headers: { Authorization: `Bearer ${Cookies.get("accessToken") || constToken}` } }
            );

            setSuccess("Payment successful! Your booking is confirmed. Check your email for details.");
            setTimeout(() => {
              onClose();
              navigate("/");
            }, 2000);
          } catch (err) {
            console.error("Error confirming payment:", err);
            alert("Payment verification failed. Please contact support.");
          } finally {
            setBusy(false);
          }
        },
        modal: {
          ondismiss: () => {
            setBusy(false);
          },
        },
      };

      const rzp = new window.Razorpay(razorpayOptions);
      rzp.open();
    } catch (error) {
      console.error("Error in payment flow:", error?.response || error);
      setError(error?.response?.data?.message || "An error occurred. Please try again.");
      setBusy(false);
    }
  };

  return (
    <div className="payment-form-wrapper">
      <div className="payment-form-container">
        <div className="payment-header">
          <h2>Complete Your Booking</h2>
          <p>Secure payment via Razorpay</p>
        </div>

        {error && <div className="payment-error">⚠️ {error}</div>}
        {success && <div className="payment-success">✓ {success}</div>}

        <div className="booking-summary">
          <div className="booking-summary-item">
            <span className="booking-summary-label">Ticket Price (per seat):</span>
            <span className="booking-summary-value">₹{ticketPrice}</span>
          </div>
          <div className="booking-summary-item">
            <span className="booking-summary-label">Number of Seats:</span>
            <span className="booking-summary-value">{selectedSeats.length}</span>
          </div>
          <div className="booking-summary-item">
            <span className="booking-summary-label">Total Amount:</span>
            <span className="booking-summary-value" style={{ fontSize: "18px" }}>₹{total}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input
              type="text"
              className="form-input"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address *</label>
            <input
              type="email"
              className="form-input"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Phone Number *</label>
            <input
              type="tel"
              className="form-input"
              placeholder="Enter 10-digit phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              pattern="[0-9]{10}"
              required
            />
          </div>

          <div className="test-card-info">
            <strong>💳 Test Mode - Use Test Card</strong>
            <div className="test-card-details">
              Card: 4111 1111 1111 1111<br/>
              Expiry: Any future date<br/>
              CVV: Any 3 digits
            </div>
          </div>

          <div className="razorpay-button-container">
            <button
              type="submit"
              className="popup-content"
              id="c-b"
              disabled={busy || !name || !email || !phone}
            >
              {busy ? (
                <>
                  <span className="loading-spinner"></span>
                  Processing...
                </>
              ) : (
                `Pay ₹${total} Now`
              )}
            </button>
          </div>

          <button
            type="button"
            className="popup-content"
            id="c-b"
            onClick={onClose}
            disabled={busy}
            style={{ 
              marginTop: "0.8rem",
              background: "#999",
              opacity: busy ? 0.6 : 1
            }}
          >
            Cancel
          </button>
        </form>

        <div className="payment-info">
          <p>
            ✓ <strong>Secure Payment:</strong> Your payment information is encrypted and secure.<br/>
            ✓ <strong>Instant Confirmation:</strong> Get your booking confirmation via email immediately.<br/>
            ✓ <strong>Multiple Payment Methods:</strong> Pay via card, UPI, net banking, and wallets.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentForm;
