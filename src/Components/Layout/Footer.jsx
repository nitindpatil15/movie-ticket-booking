import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <div className="footer-container">
        {/* Footer Content */}
        <div className="footer-grid">
          {/* Brand Section */}
          <div className="footer-section">
            <h3 className="footer-title">MovieFlix</h3>
            <p className="footer-description">
              Your ultimate destination for movie tickets and entertainment experiences.
            </p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">📱</a>
              <a href="#" className="social-link" aria-label="Twitter">🐦</a>
              <a href="#" className="social-link" aria-label="Instagram">📷</a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/movies">Browse Movies</Link></li>
              <li><Link to="/bookings">My Bookings</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="footer-section">
            <h4 className="footer-heading">Support</h4>
            <ul className="footer-links">
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#support">Help Center</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-section">
            <h4 className="footer-heading">Contact</h4>
            <ul className="footer-links">
              <li><a href="mailto:info@movieflix.com">info@movieflix.com</a></li>
              <li><a href="tel:+1234567890">+1 (234) 567-890</a></li>
              <li><p>123 Movie Street, Entertainment City</p></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {currentYear} MovieFlix. All rights reserved.
          </p>
          <p className="footer-credits">
            Designed with ❤️ by MovieFlix Team
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
