import React, { useState, useEffect } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { BK_URI } from "../../constant";
import "./TheatreByCity.css";

const TheatreByCity = () => {
  const [selectedCity, setSelectedCity] = useState("");
  const [theatres, setTheatres] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const token = Cookies.get("accessToken");

  const cities = ["Mumbai", "Delhi", "Bangalore", "Chennai", "Hyderabad", "Pune", "Kolkata"];

  const handleSearchTheatres = async () => {
    if (!selectedCity) {
      setMessage("Please select a city");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await axios.get(`${BK_URI}/theatre/gettheatrebycity?city=${selectedCity}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });

      setTheatres(response.data.theatres || []);
      if (response.data.theatres?.length === 0) {
        setMessage("No theatres found in this city");
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Error fetching theatres");
      console.error("Error:", error);
    }

    setLoading(false);
  };

  return (
    <div className="theatre-by-city-container">
      <h2>Find Theatres by City</h2>

      {message && (
        <div className={`message ${message.includes("successfully") || message.includes("No theatres") ? "info" : "error"}`}>
          {message}
        </div>
      )}

      <div className="search-section">
        <div className="city-selector">
          <label>Select City:</label>
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="city-select"
          >
            <option value="">-- Choose a City --</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleSearchTheatres}
          disabled={loading || !selectedCity}
          className="search-btn"
        >
          {loading ? "Searching..." : "Search Theatres"}
        </button>
      </div>

      {theatres.length > 0 && (
        <div className="theatres-list">
          <h3>Available Theatres in {selectedCity}</h3>
          <div className="theatres-grid">
            {theatres.map((theatre) => (
              <div key={theatre._id} className="theatre-card">
                {theatre.image && (
                  <img src={theatre.image} alt={theatre.name} className="theatre-image" />
                )}
                <div className="theatre-info">
                  <h4>{theatre.name}</h4>
                  <p className="theatre-city">{theatre.city}</p>
                  <p className="theatre-location">📍 {theatre.location}</p>
                  <p className="theatre-contact">📞 {theatre.contact}</p>
                  <p className="theatre-seats">🎫 Seats: {theatre.seats}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TheatreByCity;
