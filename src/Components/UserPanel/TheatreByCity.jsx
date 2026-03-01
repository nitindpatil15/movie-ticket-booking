import React, { useState, useEffect } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { BK_URI } from "../../constant";
import { LoadingSpinner, Alert } from "../Common";
import "./TheatreByCity.css";

const TheatreByCity = () => {
  const [selectedCity, setSelectedCity] = useState("");
  const [theatres, setTheatres] = useState([]);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);
  const token = Cookies.get("accessToken");

  const cities = [
    "Mumbai",
    "Delhi",
    "Bangalore",
    "Chennai",
    "Hyderabad",
    "Pune",
    "Kolkata",
  ];

  const handleSearchTheatres = async () => {
    if (!selectedCity) {
      setAlert({
        type: "warning",
        title: "City Required",
        message: "Please select a city to search for theatres",
      });
      return;
    }

    setLoading(true);
    setAlert(null);
    setTheatres([]);

    try {
      const response = await axios.get(
        `${BK_URI}/theatre/gettheatrebycity?city=${selectedCity}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        }
      );

      const theatresData = response.data.theatres || [];
      setTheatres(theatresData);

      if (theatresData.length === 0) {
        setAlert({
          type: "info",
          title: "No Results",
          message: `No theatres found in ${selectedCity}`,
        });
      } else {
        setAlert({
          type: "success",
          title: "Theatres Found",
          message: `Found ${theatresData.length} theatre(s) in ${selectedCity}`,
        });
      }
    } catch (error) {
      setAlert({
        type: "error",
        title: "Error Loading Theatres",
        message:
          error.response?.data?.message || "Failed to fetch theatres. Please try again.",
      });
      console.error("Error:", error);
    }

    setLoading(false);
  };

  return (
    <div className="theatre-by-city">
      {/* Alert */}
      {alert && (
        <div className="alert-wrapper">
          <Alert
            type={alert.type}
            title={alert.title}
            message={alert.message}
            onClose={() => setAlert(null)}
          />
        </div>
      )}

      {/* Header */}
      <section className="theatre-header">
        <h1 className="theatre-title">Find Theatres</h1>
        <p className="theatre-subtitle">Select your city and discover available cinemas</p>
      </section>

      {/* Search Section */}
      <section className="theatre-search">
        <div className="search-container">
          <div className="city-selector-group">
            <label htmlFor="city-select" className="city-label">
              🏙️ Select City
            </label>
            <select
              id="city-select"
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="city-select"
              aria-label="Select a city"
            >
              <option value="">Choose a city...</option>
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
            className="search-button"
            aria-label="Search for theatres"
          >
            {loading ? (
              <>
                <span className="spinner-inline"></span>
                Searching...
              </>
            ) : (
              <>
                🔍 Search Theatres
              </>
            )}
          </button>
        </div>
      </section>

      {/* Theatres Grid */}
      {loading ? (
        <div className="loading-container">
          <LoadingSpinner size="lg" />
        </div>
      ) : theatres.length > 0 ? (
        <section className="theatres-section">
          <div className="theatres-header">
            <h2 className="theatres-title">
              Available Theatres in {selectedCity}
            </h2>
            <p className="theatres-count">{theatres.length} cinema(s) found</p>
          </div>

          <div className="theatres-grid">
            {theatres.map((theatre) => (
              <div key={theatre._id} className="theatre-card">
                {theatre.image && (
                  <div className="theatre-image-wrapper">
                    <img
                      src={theatre.image}
                      alt={theatre.name}
                      className="theatre-image"
                    />
                    <div className="theatre-overlay"></div>
                  </div>
                )}
                <div className="theatre-content">
                  <h3 className="theatre-name">{theatre.name}</h3>
                  <p className="theatre-location">
                    📍 {theatre.location || "Not specified"}
                  </p>
                  <p className="theatre-city">📎 {theatre.city}</p>

                  <div className="theatre-details">
                    {theatre.contact && (
                      <div className="detail-item">
                        <span className="detail-icon">📞</span>
                        <span className="detail-text">{theatre.contact}</span>
                      </div>
                    )}
                    {theatre.seats && (
                      <div className="detail-item">
                        <span className="detail-icon">🎫</span>
                        <span className="detail-text">{theatre.seats} seats</span>
                      </div>
                    )}
                  </div>

                  <button className="btn-view-showtimes" area-label="View showtimes">
                    View Showtimes →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : selectedCity && !loading ? (
        <section className="empty-state">
          <div className="empty-icon">🎬</div>
          <h2>No Theatres Found</h2>
          <p>Try selecting a different city or check back later.</p>
        </section>
      ) : null}
    </div>
  );
};

export default TheatreByCity;
