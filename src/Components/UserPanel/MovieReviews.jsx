import React, { useState, useEffect } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { BK_URI } from "../../constant";
import "./MovieReviews.css";

const MovieReviews = ({ movieId }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 5,
    comment: "",
  });
  const [message, setMessage] = useState("");
  const token = Cookies.get("accessToken");

  useEffect(() => {
    fetchReviews();
  }, [movieId]);

  const fetchReviews = async () => {
    if (!movieId) return;
    
    setLoading(true);
    try {
      const response = await axios.get(`${BK_URI}/movie/reviews/${movieId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });
      setReviews(response.data.data || []);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    }
    setLoading(false);
  };

  const handleAddReview = async () => {
    if (!newReview.comment.trim()) {
      setMessage("Please write a review");
      return;
    }

    if (!newReview.rating || newReview.rating < 1 || newReview.rating > 5) {
      setMessage("Please select a valid rating");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        `${BK_URI}/movie/reviews/${movieId}`,
        {
          rating: newReview.rating,
          comment: newReview.comment,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        }
      );
      setMessage("Review added successfully!");
      setNewReview({ rating: 5, comment: "" });
      fetchReviews();
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || "Error adding review");
      console.error("Error:", error);
    }
    setLoading(false);
  };

  return (
    <div className="reviews-container">
      <h3>Reviews & Ratings</h3>

      {message && (
        <div className={`message ${message.includes("successfully") ? "success" : "error"}`}>
          {message}
        </div>
      )}

      <div className="review-form">
        <h4>Add Your Review</h4>
        <div className="form-group">
          <label>Rating:</label>
          <div className="rating-select">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                className={`star ${newReview.rating >= star ? "active" : ""}`}
                onClick={() => setNewReview({ ...newReview, rating: star })}
                type="button"
              >
                ★
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Your Review:</label>
          <textarea
            value={newReview.comment}
            onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
            placeholder="Share your thoughts about this movie..."
            className="review-textarea"
            rows="4"
          />
        </div>

        <button
          onClick={handleAddReview}
          disabled={loading}
          className="submit-review-btn"
        >
          {loading ? "Submitting..." : "Submit Review"}
        </button>
      </div>

      <div className="reviews-list">
        <h4>All Reviews ({reviews.length})</h4>
        {reviews.length > 0 ? (
          <div className="reviews-items">
            {reviews.map((review) => (
              <div key={review._id} className="review-item">
                <div className="review-header">
                  <span className="review-author">{review.userId?.name || "Anonymous"}</span>
                  <span className="review-rating">
                    {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                  </span>
                </div>
                <p className="review-comment">{review.comment}</p>
                <p className="review-date">
                  {new Date(review.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-reviews">No reviews yet. Be the first to review!</p>
        )}
      </div>
    </div>
  );
};

export default MovieReviews;
