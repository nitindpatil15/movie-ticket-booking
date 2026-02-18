import React, { useState, useEffect } from 'react';
import './AnalyticsDashboard.css';

const AnalyticsDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [revenueData, setRevenueData] = useState(null);
  const [moviePopularity, setMoviePopularity] = useState(null);
  const [theatreOccupancy, setTheatreOccupancy] = useState(null);
  const [userDemographics, setUserDemographics] = useState(null);
  const [bookingTrends, setBookingTrends] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchAnalyticsData();
  }, []);

  const fetchAnalyticsData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      const [overview, revenue, popularity, occupancy, demographics, trends] = await Promise.all([
        fetch('/api/v2/analytics/dashboard', {
          headers: { 'auth-token': token },
        }).then(r => r.json()),
        fetch('/api/v2/analytics/revenue', {
          headers: { 'auth-token': token },
        }).then(r => r.json()),
        fetch('/api/v2/analytics/movie-popularity', {
          headers: { 'auth-token': token },
        }).then(r => r.json()),
        fetch('/api/v2/analytics/theatre-occupancy', {
          headers: { 'auth-token': token },
        }).then(r => r.json()),
        fetch('/api/v2/analytics/user-demographics', {
          headers: { 'auth-token': token },
        }).then(r => r.json()),
        fetch('/api/v2/analytics/booking-trends', {
          headers: { 'auth-token': token },
        }).then(r => r.json()),
      ]);

      if (overview.success) setDashboardData(overview.data);
      if (revenue.success) setRevenueData(revenue.data);
      if (popularity.success) setMoviePopularity(popularity.data);
      if (occupancy.success) setTheatreOccupancy(occupancy.data);
      if (demographics.success) setUserDemographics(demographics.data);
      if (trends.success) setBookingTrends(trends.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="analytics-loading">Loading analytics...</div>;
  }

  return (
    <div className="analytics-dashboard">
      <h1 className="dashboard-title">Analytics Dashboard</h1>

      <div className="tabs-container">
        <button
          className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button
          className={`tab-button ${activeTab === 'revenue' ? 'active' : ''}`}
          onClick={() => setActiveTab('revenue')}
        >
          Revenue
        </button>
        <button
          className={`tab-button ${activeTab === 'movies' ? 'active' : ''}`}
          onClick={() => setActiveTab('movies')}
        >
          Movies
        </button>
        <button
          className={`tab-button ${activeTab === 'theatres' ? 'active' : ''}`}
          onClick={() => setActiveTab('theatres')}
        >
          Theatres
        </button>
        <button
          className={`tab-button ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
        <button
          className={`tab-button ${activeTab === 'trends' ? 'active' : ''}`}
          onClick={() => setActiveTab('trends')}
        >
          Trends
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && dashboardData && (
        <div className="tab-content">
          <div className="metrics-grid">
            <div className="metric-card">
              <h3>Total Bookings</h3>
              <p className="metric-value">{dashboardData.totalBookings}</p>
            </div>
            <div className="metric-card">
              <h3>Total Revenue</h3>
              <p className="metric-value">₹{dashboardData.totalRevenue?.toLocaleString()}</p>
            </div>
            <div className="metric-card">
              <h3>Total Users</h3>
              <p className="metric-value">{dashboardData.totalUsers}</p>
            </div>
            <div className="metric-card">
              <h3>Total Movies</h3>
              <p className="metric-value">{dashboardData.totalMovies}</p>
            </div>
            <div className="metric-card">
              <h3>Total Theatres</h3>
              <p className="metric-value">{dashboardData.totalTheatres}</p>
            </div>
            <div className="metric-card">
              <h3>Top Movie</h3>
              <p className="metric-value">{dashboardData.topMovie}</p>
            </div>
          </div>
        </div>
      )}

      {/* Revenue Tab */}
      {activeTab === 'revenue' && revenueData && (
        <div className="tab-content">
          <div className="revenue-summary">
            <div className="summary-card">
              <h3>Total Revenue</h3>
              <p className="large-value">₹{revenueData.totalRevenue?.toLocaleString()}</p>
            </div>
            <div className="summary-card">
              <h3>Total Bookings</h3>
              <p className="large-value">{revenueData.totalBookings}</p>
            </div>
            <div className="summary-card">
              <h3>Avg Per Booking</h3>
              <p className="large-value">
                ₹{(revenueData.totalRevenue / revenueData.totalBookings).toFixed(2)}
              </p>
            </div>
          </div>

          <div className="data-tables">
            <div className="table-container">
              <h3>Revenue by Month</h3>
              <table>
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>Revenue</th>
                  </tr>
                </thead>
                <tbody>
                  {revenueData.revenueByMonth?.map((item, idx) => (
                    <tr key={idx}>
                      <td>{item.month}</td>
                      <td>₹{item.revenue?.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="table-container">
              <h3>Revenue by Movie</h3>
              <table>
                <thead>
                  <tr>
                    <th>Movie</th>
                    <th>Revenue</th>
                  </tr>
                </thead>
                <tbody>
                  {revenueData.revenueByMovie?.sort((a, b) => b.revenue - a.revenue).slice(0, 10).map((item, idx) => (
                    <tr key={idx}>
                      <td>{item.movie}</td>
                      <td>₹{item.revenue?.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Movies Tab */}
      {activeTab === 'movies' && moviePopularity && (
        <div className="tab-content">
          <h2>Top Movies by Popularity</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>Movie Title</th>
                <th>Total Bookings</th>
                <th>Revenue</th>
                <th>Avg Rating</th>
              </tr>
            </thead>
            <tbody>
              {moviePopularity.map((movie, idx) => (
                <tr key={idx}>
                  <td>{movie.title}</td>
                  <td>{movie.bookings}</td>
                  <td>₹{movie.revenue?.toLocaleString()}</td>
                  <td>
                    <span className="rating-badge">
                      ⭐ {movie.avgRating?.toFixed(1) || 'N/A'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Theatres Tab */}
      {activeTab === 'theatres' && theatreOccupancy && (
        <div className="tab-content">
          <h2>Theatre Occupancy Analysis</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>Theatre Name</th>
                <th>City</th>
                <th>Total Seats</th>
                <th>Booked Seats</th>
                <th>Occupancy Rate</th>
              </tr>
            </thead>
            <tbody>
              {theatreOccupancy.map((theatre, idx) => (
                <tr key={idx}>
                  <td>{theatre.theatreName}</td>
                  <td>{theatre.city}</td>
                  <td>{theatre.totalSeats}</td>
                  <td>{theatre.bookedSeats}</td>
                  <td>
                    <div className="occupancy-bar">
                      <div
                        className="occupancy-fill"
                        style={{ width: `${theatre.occupancyRate}%` }}
                      >
                        {theatre.occupancyRate}%
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && userDemographics && (
        <div className="tab-content">
          <div className="demographics-grid">
            <div className="demographic-card">
              <h3>Total Users</h3>
              <p className="demo-value">{userDemographics.totalUsers}</p>
            </div>
            <div className="demographic-card">
              <h3>Active Users</h3>
              <p className="demo-value">{userDemographics.activeUsers}</p>
            </div>
            <div className="demographic-card">
              <h3>Inactive Users</h3>
              <p className="demo-value">{userDemographics.inactiveUsers}</p>
            </div>
            <div className="demographic-card">
              <h3>Admins</h3>
              <p className="demo-value">{userDemographics.adminUsers}</p>
            </div>
            <div className="demographic-card">
              <h3>Super Admins</h3>
              <p className="demo-value">{userDemographics.superAdminUsers}</p>
            </div>
            <div className="demographic-card">
              <h3>Customers</h3>
              <p className="demo-value">{userDemographics.customerUsers}</p>
            </div>
          </div>
        </div>
      )}

      {/* Trends Tab */}
      {activeTab === 'trends' && bookingTrends && (
        <div className="tab-content">
          <h2>Booking Trends (Last 30 Days)</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Bookings</th>
                <th>Trend</th>
              </tr>
            </thead>
            <tbody>
              {bookingTrends.map((trend, idx) => {
                const prevBookings = idx > 0 ? bookingTrends[idx - 1].bookings : trend.bookings;
                const change = trend.bookings - prevBookings;
                const percentChange = ((change / prevBookings) * 100).toFixed(1);

                return (
                  <tr key={idx}>
                    <td>{trend.date}</td>
                    <td>{trend.bookings}</td>
                    <td>
                      <span className={change >= 0 ? 'trend-up' : 'trend-down'}>
                        {change >= 0 ? '📈' : '📉'} {Math.abs(percentChange)}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AnalyticsDashboard;
