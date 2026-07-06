import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Quick Links</h3>
          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/portal">Portal</Link>
          </div>
        </div>
        <div className="footer-section">
          <h3>Student Resources</h3>
          <div className="footer-links">
            <Link to="/login">Student Login</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/departments">Departments</Link>
            <Link to="/register">Register</Link>
          </div>
        </div>
        <div className="footer-section">
          <h3>Connect With Us</h3>
          <div className="footer-social">
            <p>📧 info@jnanavriksha.edu</p>
            <p>📞 +91 123-456-7890</p>
            <p>📍 Bangalore, Karnataka</p>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 JnanaVriksha - College of Engineering. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
