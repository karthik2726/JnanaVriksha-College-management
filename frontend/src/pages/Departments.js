import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Departments.css';

function Departments() {
  const navigate = useNavigate();

  const deptCards = [
    {
      title: 'Computer Science & Engineering',
      desc: 'AI, ML, Systems, Cloud',
      intake: '120 seats',
    },
    {
      title: 'Electronics & Communication',
      desc: 'VLSI, Embedded, IoT, 5G',
      intake: '90 seats',
    },
    {
      title: 'Mechanical Engineering',
      desc: 'Design, Thermal, Manufacturing',
      intake: '90 seats',
    },
    {
      title: 'Civil Engineering',
      desc: 'Structures, Geotech, Environment',
      intake: '60 seats',
    },
    {
      title: 'Information Science',
      desc: 'Data, Security, Full-Stack',
      intake: '60 seats',
    },
  ];

  return (
    <div className="info-page">
      <header>
        <h1 className="page-title">Departments</h1>
        <button className="back-home" onClick={() => navigate('/')}>Back to Home</button>
      </header>

      <div className="info-grid">
        {deptCards.map((dept) => (
          <div key={dept.title} className="info-card">
            <h3>{dept.title}</h3>
            <p>{dept.desc}</p>
            <p><strong>Intake:</strong> {dept.intake}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Departments;
