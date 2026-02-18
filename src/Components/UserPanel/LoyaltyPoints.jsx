import React, { useState, useEffect } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { BK_URI } from "../../constant";
import "./LoyaltyPoints.css";

const LoyaltyPoints = () => {
  const [loyaltyPoints, setLoyaltyPoints] = useState(0);
  const [pointsToRedeem, setPointsToRedeem] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const token = Cookies.get("accessToken");

  useEffect(() => {
    fetchLoyaltyPoints();
    fetchRecommendations();
  }, []);

  const fetchLoyaltyPoints = async () => {
    try {
      const response = await axios.get(`${BK_URI}/user/loyalty-points`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });
      setLoyaltyPoints(response.data.data.loyaltyPoints);
    } catch (error) {
      console.error("Error fetching loyalty points:", error);
    }
  };

  const fetchRecommendations = async () => {
    try {
      const response = await axios.get(`${BK_URI}/user/recommendations`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });
      setRecommendations(response.data.data || []);
    } catch (error) {
      console.error("Error fetching recommendations:", error);
    }
  };

  const handleRedeem = async () => {
    if (pointsToRedeem <= 0) {
      setMessage("Please enter a valid number of points");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        `${BK_URI}/user/loyalty-points/redeem`,
        { pointsToRedeem },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        }
      );
      setDiscount(response.data.data.discountAmount);
      setLoyaltyPoints(response.data.data.remainingPoints);
      setMessage(`Successfully redeemed! You got $${response.data.data.discountAmount.toFixed(2)} discount`);
      setPointsToRedeem(0);
      setTimeout(() => setMessage(""), 4000);
    } catch (error) {
      setMessage(error.response?.data?.message || "Error redeeming points");
      console.error("Error:", error);
    }
    setLoading(false);
  };

  return (
    <div className="loyalty-container">
      <div className="loyalty-points-section">
        <h2>My Loyalty Points</h2>
        {message && <div className={`message ${message.includes("Successfully") ? "success" : "error"}`}>{message}</div>}

        <div className="points-display">
          <div className="points-card">
            <h3>Total Points</h3>
            <div className="points-number">{loyaltyPoints}</div>
            <p>Earn 1 point per dollar spent</p>
          </div>
        </div>

        <div className="redeem-section">
          <h3>Redeem Your Points</h3>
          <p className="info-text">100 points = $10 discount</p>
          <div className="input-group">
            <input
              type="number"
              min="0"
              max={loyaltyPoints}
              value={pointsToRedeem}
              onChange={(e) => setPointsToRedeem(parseInt(e.target.value) || 0)}
              placeholder="Enter points to redeem"
              className="points-input"
            />
            <button onClick={handleRedeem} disabled={loading || pointsToRedeem <= 0} className="redeem-btn">
              {loading ? "Processing..." : "Redeem"}
            </button>
          </div>
          {discount > 0 && <p className="discount-text">You'll get ${discount.toFixed(2)} discount</p>}
        </div>
      </div>

      <div className="recommendations-section">
        <h2>Recommended For You</h2>
        {recommendations.length > 0 ? (
          <div className="movies-grid">
            {recommendations.map((movie) => (
              <div key={movie._id} className="movie-card">
                <img src={movie.poster} alt={movie.title} />
                <h4>{movie.title}</h4>
                <p className="genre">{movie.genre}</p>
                <p className="rating">⭐ {movie.rating}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-recommendations">No recommendations available. Update your preferences to get personalized recommendations!</p>
        )}
      </div>
    </div>
  );
};

export default LoyaltyPoints;
