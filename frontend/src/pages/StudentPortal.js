import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './StudentPortal.css';
import Footer from '../components/Footer';

function StudentPortal() {
  const navigate = useNavigate();
  
  // Sample student data - in real app, this would come from API
  const [studentData, setStudentData] = useState({
    rollNo: 'CS2021001',
    name: 'John Doe',
    email: 'john.doe@jnanavriksha.edu',
    department: 'Computer Science & Engineering',
    semester: 6,
    cgpa: 8.5,
    attendance: '85%',
    marks: [
      { subject: 'Data Structures', score: 92, credits: 4, grade: 'A+' },
      { subject: 'Operating Systems', score: 88, credits: 4, grade: 'A' },
      { subject: 'Database Management', score: 85, credits: 3, grade: 'A' },
      { subject: 'Computer Networks', score: 90, credits: 4, grade: 'A+' },
      { subject: 'Web Technologies', score: 87, credits: 3, grade: 'A' }
    ],
    semesterGPA: 8.8,
    totalCredits: 18,
    attendanceDetails: {
      present: 102,
      absent: 18,
      total: 120,
      percentage: 85
    }
  });

  // In production, fetch data from API
  useEffect(() => {
    // Simulating API call
    // const fetchStudentData = async () => {
    //   try {
    //     const response = await fetch(`/api/students/${rollNo}`);
    //     const data = await response.json();
    //     setStudentData(data);
    //   } catch (error) {
    //     console.error('Error fetching student data:', error);
    //   }
    // };
    // fetchStudentData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const getCGPAColor = (cgpa) => {
    if (cgpa >= 9.0) return '#27ae60';
    if (cgpa >= 8.0) return '#00c58e';
    if (cgpa >= 7.0) return '#3498db';
    if (cgpa >= 6.0) return '#f39c12';
    return '#e74c3c';
  };

  const getAttendanceColor = (percentage) => {
    if (percentage >= 85) return '#27ae60';
    if (percentage >= 75) return '#00c58e';
    if (percentage >= 65) return '#f39c12';
    return '#e74c3c';
  };

  return (
    <div className="student-portal-container">
      <div className="student-portal-overlay">
        <div className="portal-header">
          <div className="portal-header-content">
            <h1>John Doe</h1>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>

        <div className="student-portal-content">
          {/* Student Profile Card */}
          <div className="profile-section">
            <div className="profile-card">
              <div className="profile-avatar">
                <div className="avatar-circle">
                  {studentData.name.charAt(0)}
                </div>
              </div>
              <div className="profile-info">
                <h2>{studentData.name}</h2>
                <p className="roll-number">{studentData.rollNo}</p>
                <p className="department">{studentData.department}</p>
                <p className="semester">Semester {studentData.semester}</p>
              </div>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="metrics-grid">
            <div className="metric-card" style={{ borderColor: getCGPAColor(studentData.cgpa) }}>
              <div className="metric-icon" style={{ background: `${getCGPAColor(studentData.cgpa)}20` }}>
                📊
              </div>
              <div className="metric-content">
                <h3>CGPA</h3>
                <div className="metric-value" style={{ color: getCGPAColor(studentData.cgpa) }}>
                  {studentData.cgpa}
                </div>
                <p className="metric-label">Out of 10.0</p>
              </div>
            </div>

            <div className="metric-card" style={{ borderColor: getCGPAColor(studentData.semesterGPA) }}>
              <div className="metric-icon" style={{ background: `${getCGPAColor(studentData.semesterGPA)}20` }}>
                📈
              </div>
              <div className="metric-content">
                <h3>Semester GPA</h3>
                <div className="metric-value" style={{ color: getCGPAColor(studentData.semesterGPA) }}>
                  {studentData.semesterGPA}
                </div>
                <p className="metric-label">Current Semester</p>
              </div>
            </div>

            <div className="metric-card" style={{ borderColor: getAttendanceColor(studentData.attendanceDetails.percentage) }}>
              <div className="metric-icon" style={{ background: `${getAttendanceColor(studentData.attendanceDetails.percentage)}20` }}>
                ✓
              </div>
              <div className="metric-content">
                <h3>Attendance</h3>
                <div className="metric-value" style={{ color: getAttendanceColor(studentData.attendanceDetails.percentage) }}>
                  {studentData.attendance}
                </div>
                <p className="metric-label">{studentData.attendanceDetails.present}/{studentData.attendanceDetails.total} classes</p>
              </div>
            </div>

            <div className="metric-card" style={{ borderColor: '#667eea' }}>
              <div className="metric-icon" style={{ background: '#667eea20' }}>
                🎓
              </div>
              <div className="metric-content">
                <h3>Credits</h3>
                <div className="metric-value" style={{ color: '#667eea' }}>
                  {studentData.totalCredits}
                </div>
                <p className="metric-label">This Semester</p>
              </div>
            </div>
          </div>

          {/* Marks Section */}
          <div className="marks-section">
            <h2>Subject Marks & Grades</h2>
            <div className="marks-table-container">
              <table className="marks-table">
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Marks</th>
                    <th>Credits</th>
                    <th>Grade</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {studentData.marks.map((mark, index) => (
                    <tr key={index}>
                      <td className="subject-name">{mark.subject}</td>
                      <td>
                        <span className="score-badge">{mark.score}/100</span>
                      </td>
                      <td>{mark.credits}</td>
                      <td>
                        <span className={`grade-badge grade-${mark.grade.replace('+', 'plus')}`}>
                          {mark.grade}
                        </span>
                      </td>
                      <td>
                        <span className={`status-badge ${mark.score >= 40 ? 'passed' : 'failed'}`}>
                          {mark.score >= 40 ? 'Passed' : 'Failed'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Attendance Details */}
          <div className="attendance-section">
            <h2>Attendance Details</h2>
            <div className="attendance-card">
              <div className="attendance-visual">
                <svg viewBox="0 0 200 200" className="attendance-circle">
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="#2c3e50"
                    strokeWidth="20"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke={getAttendanceColor(studentData.attendanceDetails.percentage)}
                    strokeWidth="20"
                    strokeDasharray={`${2 * Math.PI * 80}`}
                    strokeDashoffset={`${2 * Math.PI * 80 * (1 - studentData.attendanceDetails.percentage / 100)}`}
                    transform="rotate(-90 100 100)"
                    strokeLinecap="round"
                  />
                  <text
                    x="100"
                    y="100"
                    textAnchor="middle"
                    dy="10"
                    fontSize="40"
                    fontWeight="bold"
                    fill="#fff"
                  >
                    {studentData.attendanceDetails.percentage}%
                  </text>
                </svg>
              </div>
              <div className="attendance-stats">
                <div className="attendance-stat">
                  <span className="stat-icon present">✓</span>
                  <div>
                    <p className="stat-number">{studentData.attendanceDetails.present}</p>
                    <p className="stat-text">Present</p>
                  </div>
                </div>
                <div className="attendance-stat">
                  <span className="stat-icon absent">✗</span>
                  <div>
                    <p className="stat-number">{studentData.attendanceDetails.absent}</p>
                    <p className="stat-text">Absent</p>
                  </div>
                </div>
                <div className="attendance-stat">
                  <span className="stat-icon total">Σ</span>
                  <div>
                    <p className="stat-number">{studentData.attendanceDetails.total}</p>
                    <p className="stat-text">Total Classes</p>
                  </div>
                </div>
              </div>
              {studentData.attendanceDetails.percentage < 75 && (
                <div className="attendance-warning">
                  ⚠️ Warning: Your attendance is below 75%. You need {Math.ceil((0.75 * studentData.attendanceDetails.total - studentData.attendanceDetails.present))} more classes to meet the requirement.
                </div>
              )}
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}

export default StudentPortal;
