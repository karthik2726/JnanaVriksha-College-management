import React from 'react';
import { useNavigate } from 'react-router-dom';
import './About.css';

function About() {
  const navigate = useNavigate();

  return (
    <div className="info-page">
      <header>
        <h1 className="page-title">About JnanaVriksha</h1>
        <button className="back-home" onClick={() => navigate('/')}>Back to Home</button>
      </header>

      <div className="info-grid">
        <div className="info-card">
          <h3>Our Vision</h3>
          <p>To nurture innovation, research, and leadership in engineering education.</p>
        </div>
        <div className="info-card">
          <h3>Our Mission</h3>
          <p>Provide quality education, industry-ready skills, and holistic development.</p>
        </div>
        <div className="info-card">
          <h3>Accreditations</h3>
          <p>NAAC A+, NBA accredited programs, ISO certified processes.</p>
        </div>
      </div>

      <h2 className="section-title">Why Choose Us</h2>

      <div className="info-grid">
        <div className="info-card">
          <h3>Faculty</h3>
          <p>Experienced professors with strong research and industry background.</p>
        </div>
        <div className="info-card">
          <h3>Infrastructure</h3>
          <p>Modern labs, smart classrooms, innovation centers, and library.</p>
        </div>
        <div className="info-card">
          <h3>Placements</h3>
          <p>Consistent placement records with top MNCs and startups.</p>
        </div>
      </div>
    </div>
  );
}

export default About;

