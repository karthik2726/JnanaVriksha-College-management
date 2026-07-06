import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import Footer from '../components/Footer';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-overlay">
        <div className="hero-section">
          <div className="hero-badge">NAAC A+ Accredited</div>
          <h1 className="main-heading">Welcome to JnanaVriksha</h1>
          <h2 className="sub-heading">College of Engineering & Technology</h2>
          <p className="tagline">Empowering Minds, Shaping Futures - Where Innovation Meets Excellence</p>
          <div className="cta-buttons">
            <button className="cta-btn primary" onClick={() => navigate('/portal')}>
              <span>🎓</span>Portal
            </button>
            <button className="cta-btn secondary" onClick={() => navigate('/about')}>
              Learn More
            </button>
          </div>
          <div className="quick-stats">
            <div className="stat-item">
              <span className="stat-number">15+</span>
              <span className="stat-label">Years Excellence</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">5000+</span>
              <span className="stat-label">Alumni Network</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">95%</span>
              <span className="stat-label">Placement Rate</span>
            </div>
          </div>
        </div>
        
        <div className="features-section">
          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Quality Education</h3>
            <p>World-class faculty with PhD degrees and industry expertise delivering cutting-edge curriculum</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔬</div>
            <h3>Research & Innovation</h3>
            <p>State-of-the-art laboratories and research centers fostering innovation and discovery</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🌟</div>
            <h3>Career Excellence</h3>
            <p>Dedicated placement cell with partnerships with leading companies worldwide</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🏆</div>
            <h3>Awards & Recognition</h3>
            <p>NAAC A+ accredited institution with multiple national and international accolades</p>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}

export default Home;
