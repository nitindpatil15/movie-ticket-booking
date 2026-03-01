import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import PaymentForm from "./PaymentForm";
import SeatLayout from "./SeatLayout";
import "./SeatSelection.css";
import { fetchCurrentUser } from "../../Redux/User/userSlice";

function SeatSelection() {
  const { movieId, theatreId, showtimeId } = useParams();
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [showPaymentForm, setShowPaymentForm] = useState(false);

  useEffect(() => {
    dispatch(fetchCurrentUser());
  }, [dispatch]);

  const handleSeatsSelect = (seats, price) => {
    setSelectedSeats(seats);
    setTotalPrice(price);
    setShowPaymentForm(true);
  };

  return (
    <div className="seat-selection-wrapper">
      <SeatLayout
        showtimeId={showtimeId}
        theatreId={theatreId}
        onSeatsSelect={handleSeatsSelect}
      />

      {showPaymentForm && (
        <PaymentForm
          selectedSeats={selectedSeats}
          showtimeId={showtimeId}
          theatreId={theatreId}
          movieId={movieId}
          userId={currentUser?._id}
          onClose={() => setShowPaymentForm(false)}
        />
      )}
    </div>
  );
}

export default SeatSelection;
