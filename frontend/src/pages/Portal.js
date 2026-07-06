import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Portal.css';
import Footer from '../components/Footer';

function Portal() {
  const navigate = useNavigate();

  return (
    <div className="portal-container">
      <div className="portal-overlay">
        <div className="portal-content">
          <div className="portal-header">
            <h2>Portal</h2>
            <p>Choose your portal to continue</p>
          </div>

          <div className="portal-welcome-card">
            <h3>Welcome, choose a portal</h3>
            <p className="muted">Students can view their marks, attendance, and CGPA. Admins can manage student records, upload marks, and update attendance.</p>
            <div className="portal-options">
              <button 
                className="portal-option student site-btn site-btn--large"
                onClick={() => navigate('/login')}
              >
                Student Portal
              </button>
              <button 
                className="portal-option admin site-btn site-btn--large"
                onClick={() => navigate('/admin-login')}
              >
                Admin Portal
              </button>
            </div>
          </div>

          <div className="portal-grid">
            <div className="portal-card" style={{ '--card-color': '#667eea' }}>
              <div className="portal-card-icon">📚</div>
              <h3>Academic Portal</h3>
              <p>Access courses, grades, and academic resources</p>
              <div className="portal-card-arrow">→</div>
            </div>

            <div className="portal-card" style={{ '--card-color': '#f5576c' }}>
              <div className="portal-card-icon">🎓</div>
              <h3>Student Services</h3>
              <p>Apply for certificates, ID cards, and more</p>
              <div className="portal-card-arrow">→</div>
            </div>

            <div className="portal-card" style={{ '--card-color': '#27ae60' }}>
              <div className="portal-card-icon">📖</div>
              <h3>Library</h3>
              <p>Browse digital library and reserve books</p>
              <div className="portal-card-arrow">→</div>
            </div>

            <div className="portal-card" style={{ '--card-color': '#e67e22' }}>
              <div className="portal-card-icon">📝</div>
              <h3>Examination</h3>
              <p>View exam schedules and results</p>
              <div className="portal-card-arrow">→</div>
            </div>

            <div className="portal-card" style={{ '--card-color': '#3498db' }}>
              <div className="portal-card-icon">✓</div>
              <h3>Attendance</h3>
              <p>Check your attendance records</p>
              <div className="portal-card-arrow">→</div>
            </div>

            <div className="portal-card" style={{ '--card-color': '#9b59b6' }}>
              <div className="portal-card-icon">💳</div>
              <h3>Fee Payment</h3>
              <p>Pay fees and view payment history</p>
              <div className="portal-card-arrow">→</div>
            </div>

            <div className="portal-card" style={{ '--card-color': '#1abc9c' }}>
              <div className="portal-card-icon">🏠</div>
              <h3>Hostel</h3>
              <p>Hostel allotment and complaints</p>
              <div className="portal-card-arrow">→</div>
            </div>

            <div className="portal-card" style={{ '--card-color': '#e74c3c' }}>
              <div className="portal-card-icon">💼</div>
              <h3>Placements</h3>
              <p>Job opportunities and placement drives</p>
              <div className="portal-card-arrow">→</div>
            </div>

            <div 
              className="portal-card" 
              style={{ '--card-color': '#34495e' }}
              onClick={() => navigate('/admin-login')}
            >
              <div className="portal-card-icon">🛠️</div>
              <h3>Admin Portal</h3>
              <p>Manage student records and academic data (admin)</p>
              <div className="portal-card-arrow">→</div>
            </div>
          </div>

          <div className="quick-links">
            <h3>Quick Links</h3>
            <div className="quick-links-grid">
              <button className="quick-link site-btn site-btn--secondary">📢 Announcements</button>
              <button className="quick-link site-btn site-btn--secondary">📅 Academic Calendar</button>
              <button className="quick-link site-btn site-btn--secondary">👥 Faculty Directory</button>
              <button className="quick-link site-btn site-btn--secondary">📧 Contact Support</button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}

export default Portal;
