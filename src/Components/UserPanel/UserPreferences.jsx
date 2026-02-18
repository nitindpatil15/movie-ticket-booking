import React, { useState, useEffect } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { BK_URI } from "../../constant";
import "./UserPreferences.css";

const UserPreferences = () => {
  const [preferences, setPreferences] = useState({
    favoriteGenres: [],
    favoriteLanguages: [],
    preferredCities: [],
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const token = Cookies.get("accessToken");

  const genreOptions = ["Action", "Comedy", "Drama", "Horror", "Romance", "Sci-Fi", "Thriller"];
  const languageOptions = ["English", "Hindi", "Tamil", "Telugu", "Kannada"];
  const cityOptions = ["Mumbai", "Delhi", "Bangalore", "Chennai", "Hyderabad", "Pune", "Kolkata"];

  useEffect(() => {
    fetchPreferences();
  }, []);

  const fetchPreferences = async () => {
    try {
      const response = await axios.get(`${BK_URI}/user/preferences`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });
      if (response.data.data) {
        setPreferences(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching preferences:", error);
    }
  };

  const handleGenreChange = (genre) => {
    setPreferences((prev) => ({
      ...prev,
      favoriteGenres: prev.favoriteGenres.includes(genre)
        ? prev.favoriteGenres.filter((g) => g !== genre)
        : [...prev.favoriteGenres, genre],
    }));
  };

  const handleLanguageChange = (language) => {
    setPreferences((prev) => ({
      ...prev,
      favoriteLanguages: prev.favoriteLanguages.includes(language)
        ? prev.favoriteLanguages.filter((l) => l !== language)
        : [...prev.favoriteLanguages, language],
    }));
  };

  const handleCityChange = (city) => {
    setPreferences((prev) => ({
      ...prev,
      preferredCities: prev.preferredCities.includes(city)
        ? prev.preferredCities.filter((c) => c !== city)
        : [...prev.preferredCities, city],
    }));
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await axios.post(`${BK_URI}/user/preferences`, preferences, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });
      setMessage("Preferences updated successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage("Error updating preferences");
      console.error("Error:", error);
    }
    setLoading(false);
  };

  return (
    <div className="preferences-container">
      <h2>My Preferences</h2>

      {message && <div className={`message ${message.includes("successfully") ? "success" : "error"}`}>{message}</div>}

      <div className="preference-section">
        <h3>Favorite Genres</h3>
        <div className="checkbox-group">
          {genreOptions.map((genre) => (
            <label key={genre}>
              <input
                type="checkbox"
                checked={preferences.favoriteGenres.includes(genre)}
                onChange={() => handleGenreChange(genre)}
              />
              {genre}
            </label>
          ))}
        </div>
      </div>

      <div className="preference-section">
        <h3>Favorite Languages</h3>
        <div className="checkbox-group">
          {languageOptions.map((language) => (
            <label key={language}>
              <input
                type="checkbox"
                checked={preferences.favoriteLanguages.includes(language)}
                onChange={() => handleLanguageChange(language)}
              />
              {language}
            </label>
          ))}
        </div>
      </div>

      <div className="preference-section">
        <h3>Preferred Cities</h3>
        <div className="checkbox-group">
          {cityOptions.map((city) => (
            <label key={city}>
              <input
                type="checkbox"
                checked={preferences.preferredCities.includes(city)}
                onChange={() => handleCityChange(city)}
              />
              {city}
            </label>
          ))}
        </div>
      </div>

      <button onClick={handleSave} disabled={loading} className="save-btn">
        {loading ? "Saving..." : "Save Preferences"}
      </button>
    </div>
  );
};

export default UserPreferences;
